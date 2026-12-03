import { auth } from "@/lib/auth";

// POST /api/upload → uploads ONE image to ImgBB and returns its link
// Next.js docs: https://nextjs.org/docs/app/api-reference/file-conventions/route
// ImgBB docs:   https://api.imgbb.com
//
// Why here and not in the browser? The ImgBB key stays secret on the server.
export async function POST(request: Request) {
  // Only logged-in users can upload (so strangers can't use our ImgBB key)
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) {
    return Response.json({ message: "Please sign in first" }, { status: 401 });
  }

  // 1. Read the file the browser sent (field name: "image")
  const formData = await request.formData();
  const image = formData.get("image");

  if (!image) {
    return Response.json({ message: "Please choose an image" }, { status: 400 });
  }

  // 2. Send it to ImgBB with our secret key
  const imgbbForm = new FormData();
  imgbbForm.append("image", image);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
    method: "POST",
    body: imgbbForm,
  });
  const result = await res.json();

  if (!result.success) {
    return Response.json({ message: "Upload failed, please try again" }, { status: 500 });
  }

  // 3. Send back only the link, e.g. https://i.ibb.co/abc123/phone.jpg
  return Response.json({ url: result.data.display_url });
}
