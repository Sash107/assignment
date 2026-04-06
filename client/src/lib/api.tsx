const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const createIdea = async (data:any) => {
  const res = await fetch(`${API}/ideas`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
  return res.json();
};

export const getIdeas = async () => {
  const res = await fetch(`${API}/ideas`, {
    cache: "no-store"
  });
  return res.json();
};

export const getIdea = async (id:string) => {
  const res = await fetch(`${API}/ideas/${id}`, {
    cache: "no-store"
  });
  return res.json();
};