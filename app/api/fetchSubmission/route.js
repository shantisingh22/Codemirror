import fetch from "node-fetch";
export async function GET(req) {
  const submissionId = req.nextUrl.searchParams.get('submissionId');
  console.log("submissionId:", submissionId);

  try {
    const res = await fetch(
      `https://judge.csbasics.in/api/v4/contests/1/submissions/${submissionId}/source-code?strict=false`,
      {
        method: "GET",
        headers: {
          "Authorization": "Basic c2hhbnRpOnNoYW50aUBqdXN0dWp1Lmlu",
        },
      }
    );

    const result = await res.json();
    console.log("API result:", result);

    return new Response(JSON.stringify(result), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

