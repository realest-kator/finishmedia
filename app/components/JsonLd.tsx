import { brand } from "@/lib/brand";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: brand.url,
    logo: `${brand.url}/images/finishmedia/logo.png`,
    description: brand.description,
    sameAs: [
      brand.social.instagram,
      brand.social.facebook,
      brand.social.youtube,
      brand.social.twitter,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
