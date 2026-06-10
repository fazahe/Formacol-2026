import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

const seoFields = [
  { type: "string", name: "title", label: "Meta title" },
  { type: "string", name: "description", label: "Meta description", ui: { component: "textarea" } },
  { type: "string", name: "keywords", label: "Keywords" },
  { type: "image", name: "image", label: "Imagen para redes sociales" },
  { type: "string", name: "canonical", label: "Canonical URL" },
];

const linkFields = [
  { type: "string", name: "label", label: "Texto" },
  { type: "string", name: "url", label: "URL" },
];

const cardWithImageFields = [
  { type: "image", name: "image", label: "Imagen" },
  { type: "string", name: "title", label: "Título" },
  { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
];

const simplePageFields = [
  { type: "object", name: "seo", label: "SEO", fields: seoFields },
  { type: "string", name: "eyebrow", label: "Etiqueta" },
  { type: "string", name: "title", label: "Título", isTitle: true, required: true },
  { type: "string", name: "highlight", label: "Texto destacado" },
  { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
  { type: "image", name: "featuredImage", label: "Imagen destacada" },
  { type: "string", name: "contentHtml", label: "Contenido HTML", ui: { component: "textarea" } },
  {
    type: "object",
    name: "sections",
    label: "Secciones",
    list: true,
    fields: [
      { type: "string", name: "eyebrow", label: "Etiqueta" },
      { type: "string", name: "title", label: "Título" },
      { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
      { type: "image", name: "image", label: "Imagen", required: false },
      {
        type: "object",
        name: "items",
        label: "Items",
        list: true,
        fields: [
          { type: "string", name: "title", label: "Título" },
          { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
        ],
      },
    ],
  },
  {
    type: "object",
    name: "form",
    label: "Formulario de contacto",
    required: false,
    fields: [
      { type: "string", name: "title", label: "Título del formulario" },
      { type: "string", name: "description", label: "Descripción del formulario", ui: { component: "textarea" } },
      { type: "string", name: "recipient", label: "Correo destinatario" },
      { type: "string", name: "subject", label: "Asunto del correo" },
      { type: "string", name: "buttonLabel", label: "Texto del botón" },
      { type: "string", name: "successNote", label: "Nota inferior", ui: { component: "textarea" } },
      {
        type: "object",
        name: "fields",
        label: "Labels de campos",
        fields: [
          { type: "string", name: "nameLabel", label: "Label nombre" },
          { type: "string", name: "emailLabel", label: "Label correo" },
          { type: "string", name: "phoneLabel", label: "Label teléfono" },
          { type: "string", name: "companyLabel", label: "Label empresa" },
          { type: "string", name: "interestLabel", label: "Label interés" },
          { type: "string", name: "messageLabel", label: "Label mensaje" },
        ],
      },
    ],
  },
];

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "home",
        label: "Home",
        path: "content",
        format: "json",
        match: { include: "home" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: "object", name: "seo", label: "SEO", fields: seoFields },
          {
            type: "object",
            name: "navbar",
            label: "Navbar",
            fields: [
              { type: "image", name: "logo", label: "Logo" },
              { type: "string", name: "phoneLabel", label: "Texto teléfono" },
              { type: "string", name: "phoneUrl", label: "URL teléfono" },
              { type: "string", name: "buttonLabel", label: "Texto botón" },
              { type: "string", name: "buttonUrl", label: "URL botón" },
              { type: "object", name: "menu", label: "Menú", list: true, fields: linkFields },
            ],
          },
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta" },
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "highlight", label: "Texto destacado" },
              { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
              { type: "string", name: "primaryLabel", label: "Botón principal" },
              { type: "string", name: "primaryUrl", label: "URL botón principal" },
              { type: "string", name: "secondaryLabel", label: "Botón secundario" },
              { type: "string", name: "secondaryUrl", label: "URL botón secundario" },
              { type: "image", name: "image", label: "Imagen" },
              { type: "string", name: "imageAlt", label: "Alt imagen" },
              { type: "object", name: "stats", label: "Indicadores", list: true, fields: [
                { type: "string", name: "number", label: "Número" },
                { type: "string", name: "label", label: "Texto" },
              ] },
            ],
          },
          {
            type: "object",
            name: "about",
            label: "Sobre Formacol",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta" },
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "highlight", label: "Destacado" },
              { type: "string", name: "subtitle", label: "Subtítulo" },
              { type: "string", name: "paragraphs", label: "Párrafos", list: true, ui: { component: "textarea" } },
              { type: "string", name: "buttonLabel", label: "Texto botón" },
              { type: "string", name: "buttonUrl", label: "URL botón" },
              { type: "object", name: "stats", label: "Indicadores", list: true, fields: [
                { type: "string", name: "number", label: "Número" },
                { type: "string", name: "label", label: "Texto" },
                { type: "string", name: "subtitle", label: "Subtexto" },
              ] },
              { type: "object", name: "cards", label: "Tarjetas", list: true, fields: [
                { type: "string", name: "icon", label: "Ícono" },
                { type: "string", name: "title", label: "Título" },
                { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
              ] },
            ],
          },
          ...["segments", "products"].map((name) => ({
            type: "object",
            name,
            label: name === "segments" ? "Sectores Home" : "Productos Home",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta" },
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" }, required: false },
              { type: "object", name: "items", label: "Items", list: true, fields: [
                { type: "string", name: "icon", label: "Ícono", required: false },
                { type: "string", name: "title", label: "Título" },
                { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
                { type: "image", name: "image", label: "Imagen" },
                { type: "string", name: "url", label: "URL", required: false },
              ] },
            ],
          })),
          ...["sustainability", "why"].map((name) => ({
            type: "object",
            name,
            label: name === "sustainability" ? "Sostenibilidad" : "Por qué Formacol",
            fields: [
              { type: "string", name: "eyebrow", label: "Etiqueta" },
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
              { type: "object", name: "items", label: "Items", list: true, fields: [
                { type: "string", name: "number", label: "Número", required: false },
                { type: "string", name: "title", label: "Título" },
                { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
              ] },
            ],
          })),
          {
            type: "object",
            name: "cta",
            label: "CTA / Contacto",
            fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
              { type: "string", name: "primaryLabel", label: "Botón principal" },
              { type: "string", name: "primaryUrl", label: "URL principal" },
              { type: "string", name: "secondaryLabel", label: "Botón secundario" },
              { type: "string", name: "secondaryUrl", label: "URL secundario" },
              { type: "object", name: "contacts", label: "Contactos", list: true, fields: [
                { type: "string", name: "title", label: "Título" },
                { type: "string", name: "content", label: "Contenido" },
                { type: "string", name: "url", label: "URL" },
              ] },
            ],
          },
        ],
      },
      {
        name: "productPages",
        label: "Productos",
        path: "content/products",
        format: "json",
        fields: [
          { type: "object", name: "seo", label: "SEO", fields: seoFields },
          { type: "string", name: "title", label: "Título de la página", isTitle: true, required: true },
          { type: "string", name: "description", label: "Descripción corta", ui: { component: "textarea" } },
          { type: "image", name: "featuredImage", label: "Imagen destacada" },
          { type: "string", name: "contentHtml", label: "Contenido principal HTML", ui: { component: "textarea" } },
          { type: "object", name: "buttons", label: "Botones", fields: [
            { type: "string", name: "industriesLabel", label: "Texto botón industrias" },
            { type: "string", name: "industriesUrl", label: "URL botón industrias" },
            { type: "string", name: "presentationsLabel", label: "Texto botón presentaciones" },
            { type: "string", name: "presentationsUrl", label: "URL botón presentaciones" },
          ] },
          { type: "object", name: "industries", label: "Industrias relacionadas", fields: [
            { type: "string", name: "title", label: "Título sección" },
            { type: "string", name: "description", label: "Descripción sección", ui: { component: "textarea" } },
            { type: "object", name: "items", label: "Cards de industrias", list: true, fields: [
              { type: "string", name: "title", label: "Título" },
              { type: "image", name: "image", label: "Imagen" },
              { type: "string", name: "url", label: "URL", required: false },
            ] },
          ] },
          { type: "object", name: "presentations", label: "Presentaciones", fields: [
            { type: "string", name: "title", label: "Título sección" },
            { type: "string", name: "description", label: "Descripción sección", ui: { component: "textarea" } },
            { type: "object", name: "items", label: "Cards de presentaciones", list: true, fields: cardWithImageFields },
          ] },
        ],
      },
      {
        name: "industryPages",
        label: "Industrias",
        path: "content/industries",
        format: "json",
        fields: [
          { type: "object", name: "seo", label: "SEO", fields: seoFields },
          { type: "string", name: "title", label: "Título de la industria", isTitle: true, required: true },
          { type: "string", name: "description", label: "Descripción corta", ui: { component: "textarea" } },
          { type: "image", name: "featuredImage", label: "Imagen destacada" },
          { type: "string", name: "contentHtml", label: "Contenido principal HTML", ui: { component: "textarea" } },
          { type: "object", name: "solutions", label: "Soluciones", fields: [
            { type: "string", name: "title", label: "Título sección" },
            { type: "string", name: "description", label: "Descripción sección", ui: { component: "textarea" } },
            { type: "object", name: "items", label: "Soluciones", list: true, fields: cardWithImageFields },
          ] },
          { type: "object", name: "benefits", label: "Beneficios", list: true, fields: [
            { type: "string", name: "number", label: "Número" },
            { type: "string", name: "title", label: "Título" },
            { type: "string", name: "description", label: "Descripción", ui: { component: "textarea" } },
          ] },
        ],
      },
      {
        name: "simplePages",
        label: "Páginas institucionales",
        path: "content/pages",
        format: "json",
        fields: simplePageFields,
      },
    ],
  },
});
