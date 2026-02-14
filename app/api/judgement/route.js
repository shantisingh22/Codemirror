export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const submissionId = searchParams.get("submissionId");
  
    if (!submissionId) {
      return new Response(JSON.stringify({ error: "submissionId is missing" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  
    try {
      const response = await fetch(
        `https://judge.csbasics.in/api/v4/contests/1/judgements?submission_id=${submissionId}&strict=true`,
        {
          method: "GET",
          headers: {
            Authorization: "Basic c2hhbnRpOnNoYW50aUBqdXN0dWp1Lmlu",
            Accept: "application/json",
          },
        }
      );
  
      const data = await response.json();
      console.log("Judgement Data:", data); 
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  }
  