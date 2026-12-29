import Head from "next/head";
import { contactInfo, educationData, homeData, siteConfig } from "../constants";

const Seo = ({ title, description, path, noindex = false }) => {
  const url = `${siteConfig.siteUrl}${path}`;
  const image = `${siteConfig.siteUrl}${siteConfig.ogImage}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.fullName,
    alternateName: siteConfig.shortName,
    jobTitle: homeData.designation,
    description: homeData.bio,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}/img/hero/portrait-clean.png`,
    email: `mailto:${contactInfo.email}`,
    telephone: contactInfo.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vilnius",
      addressCountry: "LT",
    },
    alumniOf: educationData.map((ed) => ({
      "@type": "CollegeOrUniversity",
      name: ed.institution,
    })),
    sameAs: [
      siteConfig.socialLinks.linkedin,
      siteConfig.socialLinks.github,
    ].filter(Boolean),
    knowsAbout: [
      "Full-Stack Software Engineering",
      "Generative AI & Multi-Agent Orchestration",
      "LangGraph & LangSmith",
      "Model Context Protocol (MCP)",
      "Hybrid Retrieval-Augmented Generation (RAG)",
      "Qdrant Vector Search",
      "React.js & TypeScript",
      "Micro-Frontend Architecture",
      "Node.js & GraphQL",
      "Python, FastAPI & Pydantic",
      "Apache Kafka & Event-Driven Microservices",
      "AWS, Docker, Kubernetes & Terraform",
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#0a0d0c" />
      <meta
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow"}
      />
      <link rel="canonical" href={url} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="alternate icon" href="/img/logo/fevicon.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.shortName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Shashikanth H R — Senior Full-Stack & AI Engineer"
      />
      <meta property="og:url" content={url} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta
        name="twitter:image:alt"
        content="Shashikanth H R — Senior Full-Stack & AI Engineer"
      />

      {!noindex && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      )}
    </Head>
  );
};

export default Seo;
