import { Button } from "@/components/ui/button";
import { useState } from "react";
export default function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div className="w-full max-w-sm p-4 rounded-xl border border-border bg-card shadow-xl/10">
      <div className="text-xl font-bold mb-4">Login to GeoSafe</div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">Email:</label>
        <input 
        id="email"
        type="email"
        placeholder="Email" 
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
        className="rounded-md p-2 border border-border w-full" />

        <label htmlFor="password" className="text-sm font-medium">Password:</label>
        <input 
        id="password"
        type="password" 
        placeholder="password" 
        value={password}
        minLength={8}
        required
        onChange={(e) => setPassword(e.target.value)}
        className="rounded-md p-2 border border-border w-full" />
        <Button 
        type="submit"
        variant="outline"
        className="bg-black dark:bg-white dark:text-black text-white rounded-xl p-2 m-1 cursor-pointer">Login</Button>
      </form>
    </div>
  );
}
