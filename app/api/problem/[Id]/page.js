import AllSubmissions from "@/app/components/AllSubmissions";

export default function ProblemPage({ params }) {
  return <AllSubmissions contestId={params.id} />;
}
