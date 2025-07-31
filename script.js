document.addEventListener("DOMContentLoaded", async () => {
  console.log("🚀 script.js carregado");

  const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
  const obrasUsuario = JSON.parse(localStorage.getItem("obrasUsuario")) || [];

  // Exibir usuário
  const usuarioInfo = document.getElementById("usuarioInfo");
  if (usuario && usuarioInfo) {
    usuarioInfo.innerText = usuario.Nome;
    console.log("👤 Usuário logado:", usuario.Nome);
  } else {
    alert("Nenhum usuário logado. Faça login novamente.");
    window.location.href = "login.html";
    return;
  }

  // Preencher obras do usuário
  const obraSelect = document.getElementById("obraSelect");
  if (obraSelect && obrasUsuario.length > 0) {
    obraSelect.innerHTML = "<option value=''>Selecione uma obra...</option>";
    obrasUsuario.forEach(o => {
      const opt = document.createElement("option");
      opt.value = o["Centro de Custo"];
      opt.textContent = o.Obras;
      obraSelect.appendChild(opt);
    });

    obraSelect.addEventListener("change", () => {
      const selectedObra = obrasUsuario.find(o => o["Centro de Custo"] === obraSelect.value);
      if (selectedObra) {
        document.getElementById("centroCusto").value = selectedObra["Centro de Custo"];
        console.log("🎯 Centro de Custo atualizado:", selectedObra["Centro de Custo"]);
      }
    });
  } else {
    console.warn("⚠️ Nenhuma obra encontrada para o usuário.");
  }

  // Preencher materiais
  try {
    const respMateriais = await fetch("materiais.json");
    if (!respMateriais.ok) throw new Error("Erro ao carregar materiais.json");
    const materiais = await respMateriais.json();

    const materialSelect = document.getElementById("material");
    materialSelect.innerHTML = "<option value=''>Selecione um material...</option>";
    materiais
      .sort((a, b) => a.MATERIAIS.localeCompare(b.MATERIAIS, 'pt-BR'))
      .forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.MATERIAIS;
        opt.textContent = m.MATERIAIS;
        materialSelect.appendChild(opt);
      });

    console.log("✅ Materiais carregados:", materiais.length);
  } catch (err) {
    console.error("❌ Erro ao carregar materiais:", err);
  }
});

// Função auxiliar opcional para gerar Word
async function gerarWordEEnviar() {
  console.log("📄 Gerando Word...");

  const materiais = Array.from(document.querySelectorAll(".linha-material"))
    .map(linha => `${linha.querySelector(".material").value} — ${linha.querySelector(".quantidade").value}`)
    .join("\n");

  // Exemplo simples de geração de Word (pode ser expandido com docx.js se já estiver configurado)
  const conteudo = `
    Solicitação de Materiais
    Solicitante: ${document.getElementById("usuarioInfo").innerText}
    Obra: ${document.getElementById("obraSelect").selectedOptions[0]?.textContent}
    Data limite de entrega: ${document.getElementById("dataEntrega").value}
    Centro de Custo: ${document.getElementById("centroCusto").value}
    Local de entrega: ${document.getElementById("localEntrega").value}
    Materiais:\n${materiais}
  `;

  const blob = new Blob([conteudo], { type: "application/msword" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Solicitacao_Materiais.doc";
  link.click();

  console.log("✅ Word gerado e baixado.");
}
