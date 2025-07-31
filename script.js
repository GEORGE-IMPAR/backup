document.addEventListener("DOMContentLoaded", async () => {
  console.log("🚀 Iniciando script da solicitação...");

  const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));
  const obrasUsuario = JSON.parse(localStorage.getItem("obrasUsuario")) || [];
  console.log("👤 Usuário logado:", usuario);
  console.log("📌 Obras carregadas do localStorage:", obrasUsuario);

  if (!usuario) {
    alert("Nenhum usuário logado. Faça login novamente.");
    window.location.href = "login.html";
    return;
  }

  // Mostrar info do usuário
  const infoDiv = document.getElementById("usuarioInfo");
  if (infoDiv) {
    infoDiv.innerHTML = `
      <strong>Usuário:</strong> ${usuario.Nome} <br>
      <strong>Email:</strong> ${usuario.Email}
    `;
    console.log("✅ Usuário exibido na tela.");
  } else {
    console.warn("⚠️ Elemento #usuarioInfo não encontrado.");
  }

  // Campo centro de custo
  const centroCustoInput = document.getElementById("centroCusto");
  if (centroCustoInput) {
    centroCustoInput.readOnly = true;
  } else {
    console.warn("⚠️ Campo #centroCusto não encontrado.");
  }

  // Preencher obras
  const obraSelect = document.getElementById("obraSelect");
  if (!obraSelect) {
    console.error("❌ Select #obraSelect não encontrado no HTML!");
  } else {
    obraSelect.innerHTML = "<option value=''>Selecione uma obra...</option>";

    if (obrasUsuario.length > 0) {
      obrasUsuario.forEach((o) => {
        const opt = document.createElement("option");
        opt.value = o["Centro de Custo"];
        opt.textContent = o.Obras;
        obraSelect.appendChild(opt);
      });
      console.log("✅ Obras carregadas no select:", obrasUsuario.length);

      obraSelect.addEventListener("change", () => {
        const selectedObra = obrasUsuario.find(o => o["Centro de Custo"] === obraSelect.value);
        if (selectedObra && centroCustoInput) {
          centroCustoInput.value = selectedObra["Centro de Custo"];
          console.log("🎯 Centro de Custo atualizado:", selectedObra["Centro de Custo"]);
        }
      });
    } else {
      console.warn("⚠️ Nenhuma obra encontrada para este usuário.");
    }
  }

  // Carregar materiais
  try {
    const respMateriais = await fetch("materiais.json");
    if (!respMateriais.ok) throw new Error("Erro ao carregar materiais.json");
    const materiais = await respMateriais.json();

    const materialSelect = document.getElementById("material");
    if (!materialSelect) {
      console.error("❌ Select #material não encontrado no HTML!");
    } else {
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
    }
  } catch (err) {
    console.error("❌ Erro ao carregar materiais:", err);
  }
});
