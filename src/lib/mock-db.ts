import type { Book, Loan, User } from "./schemas";

/**
 * Banco em memória que simula o Supabase.
 * Em produção, substituir por chamadas ao @supabase/supabase-js
 * (server-side e client-side conforme RLS).
 */

const BOOK_COVERS = [
  "https://picsum.photos/seed/book1/400/600",
  "https://picsum.photos/seed/book2/400/600",
  "https://picsum.photos/seed/book3/400/600",
  "https://picsum.photos/seed/book4/400/600",
  "https://picsum.photos/seed/book5/400/600",
  "https://picsum.photos/seed/book6/400/600",
  "https://picsum.photos/seed/book7/400/600",
  "https://picsum.photos/seed/book8/400/600",
  "https://picsum.photos/seed/book9/400/600",
  "https://picsum.photos/seed/book10/400/600",
  "https://picsum.photos/seed/book11/400/600",
  "https://picsum.photos/seed/book12/400/600",
];

const RAW_BOOKS: Array<Omit<Book, "id" | "created_at">> = [
  {
    title: "Código Limpo: Habilidades de Agile Software",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    genre: "Tecnologia",
    year: 2008,
    pages: 464,
    synopsis:
      "Um guia essencial para escrever código de qualidade. Ensina princípios, padrões e heurísticas para construir sistemas manuteníveis e legíveis ao longo do ciclo de vida do software.",
    stock: 4,
    cover_url: BOOK_COVERS[0],
  },
  {
    title: "O Senhor dos Anéis: A Sociedade do Anel",
    author: "J. R. R. Tolkien",
    isbn: "978-8533603173",
    genre: "Fantasia",
    year: 1954,
    pages: 576,
    synopsis:
      "Primeiro volume da épica trilogia que definiu a alta fantasia moderna. A jornada de Frodo Bolseiro para destruir o Um Anel e salvar a Terra-média.",
    stock: 3,
    cover_url: BOOK_COVERS[1],
  },
  {
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    isbn: "978-8572320122",
    genre: "Ficção",
    year: 1943,
    pages: 96,
    synopsis:
      "Clássico universal sobre amor, amizade e o que é essencial. Uma fábula delicada que atravessa gerações e convida a repensar os valores da vida adulta.",
    stock: 6,
    cover_url: BOOK_COVERS[2],
  },
  {
    title: "Sapiens: Uma Breve História da Humanidade",
    author: "Yuval Noah Harari",
    isbn: "978-8535922781",
    genre: "História",
    year: 2011,
    pages: 448,
    synopsis:
      "Como o Homo sapiens passou de animal insignificante a dono do planeta? Uma investigação fascinante sobre revolução cognitiva, agricultura e ciência.",
    stock: 2,
    cover_url: BOOK_COVERS[3],
  },
  {
    title: "O Homem Que Calculava",
    author: "Malba Tahan",
    isbn: "978-8501018131",
    genre: "Ficção",
    year: 1938,
    pages: 256,
    synopsis:
      "O sábio Beremiz resolve enigmas matemáticos em meio ao cenário exótico do Oriente Médio. Um clássico brasileiro que torna a matemática acessível e divertida.",
    stock: 5,
    cover_url: BOOK_COVERS[4],
  },
  {
    title: "Dom Casmurro",
    author: "Machado de Assis",
    isbn: "978-8520925681",
    genre: "Romance",
    year: 1899,
    pages: 240,
    synopsis:
      "Bentinho narra sua trajetória de amor e ciúmes ao lado de Capitu. Obra-prima de Machado de Assis, um dos maiores expoentes da literatura brasileira.",
    stock: 3,
    cover_url: BOOK_COVERS[5],
  },
  {
    title: "Clean Architecture",
    author: "Robert C. Martin",
    isbn: "978-0134494166",
    genre: "Tecnologia",
    year: 2017,
    pages: 432,
    synopsis:
      "Um guia sobre a arquitetura de software baseado em fronteiras limpas entre casos de uso, entidades, frameworks e drivers. Essencial para engenheiros sênior.",
    stock: 2,
    cover_url: BOOK_COVERS[6],
  },
  {
    title: "1984",
    author: "George Orwell",
    isbn: "978-0451524935",
    genre: "Ficção",
    year: 1949,
    pages: 328,
    synopsis:
      "Distopia clássica sobre um regime totalitário que monitora cada pensamento. Uma advertência atemporal sobre poder, linguagem e liberdade.",
    stock: 4,
    cover_url: BOOK_COVERS[7],
  },
  {
    title: "A Revolução dos Bichos",
    author: "George Orwell",
    isbn: "978-8522031672",
    genre: "Ficção",
    year: 1945,
    pages: 128,
    synopsis:
      "Fábula política sobre uma fazenda em que os animais expulsam o dono e instauram uma sociedade igualitária — que logo revela suas contradições.",
    stock: 5,
    cover_url: BOOK_COVERS[8],
  },
  {
    title: "Fundação",
    author: "Isaac Asimov",
    isbn: "978-8576570667",
    genre: "Ficção",
    year: 1951,
    pages: 320,
    synopsis:
      "O psicohistoriador Hari Seldon prevê a queda do Império Galáctico e organiza um plano para preservar o conhecimento humano por mil anos.",
    stock: 2,
    cover_url: BOOK_COVERS[9],
  },
  {
    title: "O Mito de Sísifo",
    author: "Albert Camus",
    isbn: "978-8533612692",
    genre: "Filosofia",
    year: 1942,
    pages: 160,
    synopsis:
      "Ensaio sobre o absurdo da condição humana. Camus defende que a felicidade reside na revolta consciente contra o sem sentido do mundo.",
    stock: 3,
    cover_url: BOOK_COVERS[10],
  },
  {
    title: "Breves Respostas para Grandes Questões",
    author: "Stephen Hawking",
    isbn: "978-8551003878",
    genre: "Ciência",
    year: 2018,
    pages: 256,
    synopsis:
      "O legado final de Hawking, respondendo às grandes perguntas da cosmologia: origem do universo, vida extraterrestre, inteligência artificial e futuro da humanidade.",
    stock: 2,
    cover_url: BOOK_COVERS[11],
  },
];

/** Geradores determinísticos (sem `any`, sem `Math.random` não controlado) */
const NAMES = [
  "Ana Beatriz", "Carlos Eduardo", "Daniela Souza", "Eduardo Lima",
  "Fernanda Dias", "Gustavo Alves", "Helena Vasconcelos", "Igor Moreira",
  "Júlia Ramos", "Kelvin Barros", "Lívia Santana", "Márcio Teixeira",
];

export interface SeedData {
  users: User[];
  books: Book[];
  loans: Loan[];
  admin: User;
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function uuidFrom(index: number, prefix: string): string {
  const s = `${prefix}-${index.toString(16).padStart(12, "0")}`;
  return `00000000-0000-0000-0000-${s.padEnd(12, "0").slice(0, 12)}`;
}

export function seedDatabase(): SeedData {
  const now = new Date("2026-01-01T00:00:00Z");
  const admin: User = {
    id: uuidFrom(0, "admin"),
    name: "Ana Beatriz (Admin)",
    email: "admin@bibliotech.io",
    role: "admin",
    active: true,
    created_at: now,
  };
  const sampleUser: User = {
    id: uuidFrom(1, "user"),
    name: "Usuário Leitor",
    email: "leitor@bibliotech.io",
    role: "user",
    active: true,
    created_at: now,
  };
  const users: User[] = NAMES.slice(0, 8).map((n, i) => ({
    id: uuidFrom(i + 2, "user"),
    name: n,
    email: `${n.toLowerCase().replace(/\s+/g, ".")}@bibliotech.io`,
    role: "user",
    active: hashStr(n) % 7 !== 0,
    created_at: now,
  }));

  const books: Book[] = RAW_BOOKS.map((b, i) => ({
    id: uuidFrom(i, "book"),
    created_at: now,
    ...b,
  }));

  const loans: Loan[] = [
    {
      id: uuidFrom(0, "loan"),
      book_id: books[2].id,
      user_id: sampleUser.id,
      checkout_at: new Date(now.getTime() - 3 * 86400000),
      due_at: new Date(now.getTime() + 11 * 86400000),
      returned_at: null,
      status: "active",
    },
    {
      id: uuidFrom(1, "loan"),
      book_id: books[4].id,
      user_id: users[2].id,
      checkout_at: new Date(now.getTime() - 20 * 86400000),
      due_at: new Date(now.getTime() - 6 * 86400000),
      returned_at: null,
      status: "expired",
    },
    {
      id: uuidFrom(2, "loan"),
      book_id: books[1].id,
      user_id: users[1].id,
      checkout_at: new Date(now.getTime() - 10 * 86400000),
      due_at: new Date(now.getTime() + 4 * 86400000),
      returned_at: new Date(now.getTime() - 2 * 86400000),
      status: "returned",
    },
  ];

  return {
    users: [admin, sampleUser, ...users],
    books,
    loans,
    admin,
  };
}
