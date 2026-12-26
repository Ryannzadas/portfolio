/**
 * Gera content/projetos-reserva.json: a cópia dos projetos usada quando a API do GitHub não responde.
 * Rode quando publicar um projeto novo: node scripts/atualizar-reserva.mjs
 * GITHUB_TOKEN é opcional.
 */
import { writeFile } from "node:fs/promises";

const usuario = "Ryannzadas";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-reserva",
  ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
};
const buscar = async (caminho) => {
  const res = await fetch(`https://api.github.com${caminho}`, { headers });
  if (!res.ok) throw new Error(`GitHub ${res.status} em ${caminho}`);
  return res.json();
};

const repos = (await buscar(`/users/${usuario}/repos?per_page=100&sort=pushed`)).filter(
  (r) => !r.archived && r.topics?.includes("portfolio"),
);
const reserva = await Promise.all(
  repos.map(async (r) => {
    const capa = `https://raw.githubusercontent.com/${usuario}/${r.name}/${r.default_branch}/preview.png`;
    const [linguagens, temCapa] = await Promise.all([
      buscar(`/repos/${usuario}/${r.name}/languages`),
      fetch(capa, { method: "HEAD" }).then((x) => x.ok),
    ]);
    return {
      id: r.id,
      slug: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      stars: r.stargazers_count,
      language: r.language,
      languages: Object.entries(linguagens).sort((a, b) => b[1] - a[1]).map(([nome]) => nome),
      topics: r.topics.filter((t) => t !== "portfolio"),
      image: temCapa ? capa : null,
      branch: r.default_branch,
      updatedAt: r.pushed_at,
    };
  }),
);
await writeFile(new URL("../content/projetos-reserva.json", import.meta.url), JSON.stringify(reserva, null, 2) + "\n");
console.log(`${reserva.length} projetos guardados.`);
