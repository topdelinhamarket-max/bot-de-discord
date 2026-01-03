export function listVMs(req, res) {
  // futuramente isso vem da Nebula ou do banco
  res.json([
    {
      id: "vm_01",
      name: "green-c3c237c5",
      ip: "0.0.0.0",
      status: "Ligada",
      user: "gmcloud.gg",
      expires: "2026-01-25 13:50"
    }
  ]);
}

export function startVM(req, res) {
  const { id } = req.params;

  res.json({
    status: "starting",
    message: `VM ${id} está iniciando`
  });
}

export function stopVM(req, res) {
  const { id } = req.params;

  res.json({
    status: "stopping",
    message: `VM ${id} está desligando`
  });
}
