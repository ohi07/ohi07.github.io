// Only publish the count of public repositories. The token stays on the runner.
import { writeFile } from "node:fs/promises";
const headers = { Accept: "application/vnd.github+json" };
if (process.env.GH_TOKEN)
  headers.Authorization = "Bearer " + process.env.GH_TOKEN;
try {
  const response = await fetch("https://api.github.com/users/ohi07", {
    headers,
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error("HTTP " + response.status);
  const user = await response.json();
  if (user.login !== "ohi07" || !Number.isSafeInteger(user.public_repos))
    throw Error("Unexpected response");
  await writeFile(
    "app/stats.json",
    JSON.stringify({ repos: user.public_repos }) + "\n",
  );
  console.log("Public repositories:", user.public_repos);
} catch (err) {
  console.warn("Using the saved public count.", err.message);
}
