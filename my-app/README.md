# 📚 AI Book Advisor# 📚 AI Book AdvisorThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



Asistente inteligente de recomendación de libros con Next.js, Vercel AI SDK, **Prisma ORM** y Google Books API.



## 🚀 CaracterísticasAsistente inteligente de recomendación de libros con Next.js, Vercel AI SDK y Google Books API.## Getting Started



- ✅ Chat conversacional con streaming en tiempo real

- ✅ Tool calling con 6 herramientas integradas  

- ✅ Búsqueda de libros con Google Books API## 🚀 CaracterísticasFirst, run the development server:

- ✅ Gestión de listas de lectura con página de perfil

- ✅ Estadísticas de lectura personalizadas

- ✅ **Base de datos SQLite con Prisma ORM**

- ✅ Interfaz responsive con Tailwind CSS- ✅ Chat conversacional con streaming en tiempo real```bash

- ✅ Sanitización y validación de inputs

- ✅ Tool calling con 6 herramientas integradas  npm run dev

## 🛠️ Tecnologías

- ✅ Búsqueda de libros con Google Books API# or

- **Framework**: Next.js 16+ (App Router)

- **AI SDK**: Vercel AI SDK v3- ✅ Gestión de listas de lecturayarn dev

- **LLM Provider**: OpenRouter (claude-3-haiku)

- **External API**: Google Books API- ✅ Estadísticas de lectura personalizadas# or

- **Database**: SQLite + Prisma ORM

- **Styling**: Tailwind CSS 4- ✅ Interfaz responsive con Tailwind CSSpnpm dev

- **Language**: TypeScript

- ✅ Sanitización y validación de inputs# or

## ⚙️ Configuración

- ✅ API keys seguras en backendbun dev

### 1. Instalar dependencias

```

```bash

npm install## 🛠️ Tecnologías

```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 2. Configurar variables de entorno

- **Framework**: Next.js 16+ (App Router)

Crea `.env.local`:

- **AI SDK**: Vercel AI SDK v3You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

```env

OPENROUTER_API_KEY=sk-or-v1-tu-key- **LLM Provider**: OpenRouter (compatible con OpenAI)

OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

OPENROUTER_MODEL=anthropic/claude-3-haiku- **External API**: Google Books APIThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

GOOGLE_BOOKS_API_KEY=tu-google-books-key

DATABASE_URL="file:./dev.db"- **Database**: JSON file (fácilmente reemplazable)

```

- **Styling**: Tailwind CSS 4## Learn More

### 3. Inicializar base de datos Prisma

- **Language**: TypeScript

```bash

npx prisma generateTo learn more about Next.js, take a look at the following resources:

npx prisma migrate dev

```## ⚙️ Configuración



### 4. Ejecutar aplicación- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.



```bash### 1. Instalar dependencias- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

npm run dev

```



Abre http://localhost:3000```bashYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!



## 🎯 Herramientas Disponiblesnpm install



1. **searchBooks**: Buscar libros por título/autor/tema```## Deploy on Vercel

2. **getBookDetails**: Información detallada de un libro

3. **addToReadingList**: Agregar a lista "Quiero Leer"

4. **getReadingList**: Ver libros pendientes

5. **markAsRead**: Marcar como leído con rating/review### 2. Configurar variables de entornoThe easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

6. **getReadingStats**: Estadísticas de lectura



## 💬 Ejemplos de uso

Crea `.env.local`:Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```

"Recomiéndame libros de ciencia ficción"

"Agrega Dune a mi lista"```env

"Terminé 1984, 5 estrellas, excelente libro"OPENROUTER_API_KEY=sk-or-v1-tu-key

"Muéstrame mis estadísticas"OPENROUTER_BASE_URL=https://openrouter.ai/api/v1

```OPENROUTER_MODEL=anthropic/claude-3-haiku

GOOGLE_BOOKS_API_KEY=tu-google-books-key

## 📁 Estructura del proyecto```



```⚠️ **NUNCA** commitees `.env.local`

app/

├── api/### 3. Ejecutar

│   ├── chat/route.ts          # Endpoint con tool calling

│   ├── profile/route.ts       # API para perfil de usuario```bash

│   ├── mark-as-read/route.ts  # Marcar libros como leídosnpm run dev

│   └── reading-list/route.ts  # Gestión de lista```

├── components/

│   ├── Chat.tsx               # Componente principal del chatAbre http://localhost:3000

│   └── Message.tsx            # Burbujas de mensaje

├── hooks/## 🎯 Herramientas Disponibles

│   └── useChat.ts             # Hook de Vercel AI SDK

├── lib/1. **searchBooks**: Buscar libros por título/autor/tema

│   ├── prisma.ts              # Cliente de Prisma2. **getBookDetails**: Información detallada de un libro

│   ├── database.ts            # Funciones de BD con Prisma3. **addToReadingList**: Agregar a lista "Quiero Leer"

│   ├── googleBooks.ts         # Cliente de Google Books API4. **getReadingList**: Ver libros pendientes

│   ├── toolSchemas.ts         # Definición de 6 tools5. **markAsRead**: Marcar como leído con rating/review

│   └── tools/                 # Implementación de cada tool6. **getReadingStats**: Estadísticas de lectura

└── profile/

    └── page.tsx               # Página de perfil con listas## 💬 Ejemplos



prisma/```

├── schema.prisma              # Esquema de base de datos"Recomiéndame libros de ciencia ficción"

└── migrations/                # Migraciones de Prisma"Agrega Dune a mi lista"

```"Terminé 1984, 5 estrellas"

"Muéstrame mis estadísticas"

## 🗄️ Base de Datos (Prisma + SQLite)```



### Modelos:## 📁 Estructura



**ReadingListItem**```

- id, userId, bookIdapp/

- bookTitle, bookAuthors, bookThumbnail├── api/chat/route.ts       # Tool calling endpoint

- priority (high/medium/low)├── components/             # UI components

- notes, addedAt├── hooks/useChat.ts        # Vercel AI SDK hook

└── lib/

**BookRead**    ├── googleBooks.ts      # Google Books client

- id, userId, bookId    ├── database.ts         # Persistencia JSON

- bookTitle, bookAuthors, bookThumbnail    ├── toolSchemas.ts      # Tool definitions

- rating (1-5), review    └── tools/              # 6 tools implementadas

- dateFinisheddata/books.json             # Base de datos

```

## 🔒 Seguridad

## 🔒 Seguridad

- ✅ API keys solo en backend

- ✅ Validación de inputs con zod- ✅ API keys solo en backend

- ✅ Sanitización de texto- ✅ Validación de inputs

- ✅ `.env.local` ignorado en git- ✅ Sin exposición en cliente

- ✅ Rate limiting en APIs- ✅ `.env.local` ignorado en git



## 📚 Recursos## 📚 Recursos



- [Vercel AI SDK](https://sdk.vercel.ai/)- [Vercel AI SDK](https://sdk.vercel.ai/)

- [Prisma Docs](https://www.prisma.io/docs)- [OpenRouter](https://openrouter.ai/docs)

- [OpenRouter](https://openrouter.ai/docs)- [Google Books API](https://developers.google.com/books/docs/v1/using)

- [Google Books API](https://developers.google.com/books)
