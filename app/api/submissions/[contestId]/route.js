import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  const { contestId } = params;
  const username = "shanti";
  const password = "shanti@justuju.in";
  const token = Buffer.from(`${username}:${password}`).toString("base64");

  try {
    const res = await fetch(
      `https://judge.csbasics.in/api/v4/contests/${contestId}/submissions?strict=false`,
      { headers: { Authorization: `Basic ${token}` } }
    );
    if (!res.ok)
      return NextResponse.json(
        { status: res.status }
      );

    const submissions = await res.json();

    const teamRes = await fetch(
      `https://judge.csbasics.in/api/v4/contests/${contestId}/teams?strict=false`,
      { headers: { Authorization: `Basic ${token}` } }
    );
    const teamsData = await teamRes.json();
    const teamMap = {};
    teamsData.forEach((t) => {
      teamMap[t.id] = t.name; 
    });

    const submissionsWithDetails = await Promise.all(
      submissions.map(async (s) => {
        let verdict = "Pending";
        try {
          const verdictRes = await fetch(
            `https://judge.csbasics.in/api/v4/contests/${contestId}/judgements?submission_id=${s.id}&strict=true`,
            { headers: { Authorization: `Basic ${token}` } }
          );
          const verdictData = await verdictRes.json();
          verdict = verdictData[0]?.judgement_type_id || "Pending";
        } catch {}

        return {
          ...s,
          verdict,
          team_name: teamMap[s.team_id] || "Unknown", 
        };
      })
    );

    return NextResponse.json(submissionsWithDetails);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}




