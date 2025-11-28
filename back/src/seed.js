const { sequelize, User, Product } = require("./models");
const bcrypt = require("bcryptjs");

async function seed() {
  try {
    console.log("🧨 Limpando e recriando banco...");
    await sequelize.sync({ force: true });

    console.log("🔐 Gerando hash da senha padrão...");
    const senhaHash = await bcrypt.hash("1234", 10);

    // ============================================
    // SEED DE USUÁRIOS
    // ============================================

    const usersData = [
      {
        id: 1,
        nome: "Administrador",
        email: "admin@mercado.com",
        senha_hash: senhaHash,
        foto_url: "https://i.pravatar.cc/100?img=12",
        telefone: "(83) 99999-0000",
        endereco: "Rua das Flores, 123 - Centro, João Pessoa - PB",
        criado_em: new Date("2024-01-10 14:22"),
        atualizado_em: new Date("2024-01-10 14:22"),
      },
      {
        id: 2,
        nome: "Maria",
        email: "maria@mercado.com",
        senha_hash: senhaHash,
        foto_url: "https://i.pravatar.cc/100?img=5",
        telefone: "(83) 98888-1122",
        endereco: "Av. Beira Rio, 450 - Torre, João Pessoa - PB",
        criado_em: new Date("2024-02-05 09:30"),
        atualizado_em: new Date("2024-02-05 09:30"),
      },
    ];

    console.log("👤 Inserindo usuários...");
    await User.bulkCreate(usersData);

    // ============================================
    // SEED DE PRODUTOS
    // ============================================

    const productsData = [
      {
        id: 1,
        nome: "Café Torrado",
        descricao: "Café torrado e moído, aroma forte e sabor encorpado.",
        preco: 19.9,
        img: "https://images.pexels.com/photos/25547393/pexels-photo-25547393.jpeg",
        criado_em: new Date("2025-01-01T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-01T10:00:00.000Z"),
      },
      {
        id: 2,
        nome: "Suco Natural de Laranja",
        descricao: "Suco 100% natural, sem adição de açúcar.",
        preco: 12.5,
        img: "https://images.pexels.com/photos/6416553/pexels-photo-6416553.jpeg",
        criado_em: new Date("2025-01-02T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-02T10:00:00.000Z"),
      },
      {
        id: 3,
        nome: "Pão Francês",
        descricao: "Pão crocante por fora e macio por dentro.",
        preco: 0.89,
        img: "https://media.istockphoto.com/id/499421407/pt/foto/cesta-de-p%C3%A3o-bolillos.jpg?s=2048x2048&w=is&k=20&c=sK4ePy6eGHGTzb_BSF85XbHhX1TbGo07grN2Ot6cQdU=",
        criado_em: new Date("2025-01-03T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-03T10:00:00.000Z"),
      },
      {
        id: 4,
        nome: "Bolo Caseiro",
        descricao: "Bolo simples de baunilha com sabor de infância.",
        preco: 14.9,
        img: "https://images.pexels.com/photos/1359321/pexels-photo-1359321.jpeg",
        criado_em: new Date("2025-01-04T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-04T10:00:00.000Z"),
      },
      {
        id: 5,
        nome: "Carne Bovina (Acém)",
        descricao: "Ideal para cozidos e receitas do dia a dia.",
        preco: 29.9,
        img: "https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg",
        criado_em: new Date("2025-01-05T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-05T10:00:00.000Z"),
      },
      {
        id: 6,
        nome: "Filé de Frango",
        descricao: "Peito de frango sem pele e sem osso.",
        preco: 18.9,
        img: "https://media.istockphoto.com/id/1382333146/pt/foto/grilled-healthy-chicken-breasts-cooked-on-a-grill-pan-black-background-top-view.jpg?s=2048x2048&w=is&k=20&c=2kFcbT36iVv_nMVpGlfH14XhU8Qm4qrFsDGCE15_AiY=",
        criado_em: new Date("2025-01-06T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-06T10:00:00.000Z"),
      },
      {
        id: 7,
        nome: "Banana Nanica",
        descricao: "Bananas frescas, ricas em potássio.",
        preco: 6.9,
        img: "https://media.istockphoto.com/id/959104928/pt/foto/banana.jpg?s=2048x2048&w=is&k=20&c=WsPkVp6PtMvwYXOXQsqaAb5uJI6omunB766VfEwbME4=",
        criado_em: new Date("2025-01-07T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-07T10:00:00.000Z"),
      },
      {
        id: 8,
        nome: "Tomate Vermelho",
        descricao: "Tomates maduros e suculentos.",
        preco: 7.49,
        img: "https://media.istockphoto.com/id/91476821/pt/foto/tr%C3%AAs-tomates.jpg?s=612x612&w=0&k=20&c=CPiaK8zF_dkurJ2dZgSKMZv3gyjUM8YtWrpVEPHxCfQ=",
        criado_em: new Date("2025-01-08T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-08T10:00:00.000Z"),
      },
      {
        id: 9,
        nome: "Detergente Neutro",
        descricao: "Lava-louças neutro com alto rendimento.",
        preco: 3.99,
        img: "https://images.pexels.com/photos/9225633/pexels-photo-9225633.jpeg",
        criado_em: new Date("2025-01-09T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-09T10:00:00.000Z"),
      },
      {
        id: 10,
        nome: "Sabão em Pó",
        descricao: "Remove manchas difíceis e deixa perfume agradável.",
        preco: 14.9,
        img: "https://media.istockphoto.com/id/517747006/pt/foto/detergente-da-roupa-de-lavagem.jpg?s=612x612&w=0&k=20&c=hYYYDYO3NhWYq91Okl_4Nguovv3TtsF5EM7KYBW1VgU=",
        criado_em: new Date("2025-01-10T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-10T10:00:00.000Z"),
      },
      {
        id: 11,
        nome: "Arroz Branco Tipo 1",
        descricao: "Grãos selecionados, soltinhos após cozinhar.",
        preco: 21.9,
        img: "https://media.istockphoto.com/id/1165114438/pt/foto/boiled-rice-in-a-bowl.jpg?s=612x612&w=0&k=20&c=dkj7Vrvn_LVQyEvHo5glBf7nodyemTXIaFbIcRTPQ-g=",
        criado_em: new Date("2025-01-11T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-11T10:00:00.000Z"),
      },
      {
        id: 12,
        nome: "Feijão Carioca",
        descricao: "Feijão fresco, ideal para aquele almoço caseiro.",
        preco: 9.49,
        img: "https://media.istockphoto.com/id/149072775/pt/foto/feij%C3%B5es.jpg?s=612x612&w=0&k=20&c=obUjONY9F1bvfrIOzTH-AJCwr8-bGNJLRJwAwzTfLJM=",
        criado_em: new Date("2025-01-12T10:00:00.000Z"),
        atualizado_em: new Date("2025-01-12T10:00:00.000Z"),
      },
    ];

    console.log("🛒 Inserindo produtos...");
    await Product.bulkCreate(productsData);

    console.log("✅ SEED COMPLETO COM SUCESSO!");
    process.exit(0);

  } catch (e) {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  }
}

seed();
