document.getElementById("ncForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  let photosBase64 = [];

  // Liste des champs photo
  const photoInputs = ["photo_nc_1", "photo_nc_2", "photo_nc_3"];

  for (let id of photoInputs) {
    const input = document.getElementById(id);
    if (input.files.length > 0) {
      const file = input.files[0];
      const base64 = await toBase64(file);
      photosBase64.push({
        name: file.name,
        type: file.type,
        data: base64.split(",")[1]
      });
    }
  }

  const data = {
    date: date_nc.value,
    responsable: responsable_declaration.value,
    fonction: fonction.value,
    zone: zone.value,
    type: type_nc.value,
    gravite: gravite.value,
    description: description.value,
    action_corrective: action_corrective.value,
    responsable_action: responsable_action.value,
    action_preventive: action_preventive.value,
    decision: decision.value,
    photos: photosBase64
  };

  fetch("https://script.google.com/macros/s/AKfycbwV1YSZrYF1GwTDMLlKfvs3E-9Y38pMg5oaVnAHpTttQToaUJDU1BPNfId9_cXoQUISqg/exec", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.text())
  .then(() => {
    alert("✅ Non-conformité envoyée avec photos");
    document.getElementById("ncForm").reset();
  })
  .catch(err => {
    alert("❌ Erreur lors de l’envoi");
    console.error(err);
  });
});

// Fonction utilitaire Base64
function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
    reader.readAsDataURL(file);
  });
}


