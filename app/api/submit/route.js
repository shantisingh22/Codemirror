// export async function POST(req) {
//   try {
//     const formData = await req.formData();

//     const response = await fetch("https://judge.csbasics.in/api/v4/contests/1/submissions?strict=false", {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         Authorization: "Basic c2hhbnRpOnNoYW50aUBqdXN0dWp1Lmlu",
//       },
//       body: formData,
//     });

//     const result = await response.json();

//     return new Response(JSON.stringify(result), {
//       status: 200,
//       headers: { "Content-Type": "application/json" },
//     });
//   } catch (error) {
//     return new Response(JSON.stringify({ error: error.message }), {
//       status: 300,
//       headers: { "Content-Type": "application/json" },
//     });
//   }
// }
