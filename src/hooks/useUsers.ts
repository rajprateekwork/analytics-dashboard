import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import type { User } from "../types/user";

export const useUsers = () => {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetchUsers()
      .then((res) => setData(res.users))
      .catch(() => setError("Error fetching users"))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
};