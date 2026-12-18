import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  const body = `# Saxena Skin and Cosmetic Clinic\n\nSaxena Skin and Cosmetic Clinic is a dermatology and cosmetic clinic in Jabalpur, Madhya Pradesh, India.\n\n- [About the clinic](https://saxenasskinandcosmetics.co.in/about-us/)\n- [Conditions we treat](https://saxenasskinandcosmetics.co.in/conditions-we-treat/)\n- [Our doctors](https://saxenasskinandcosmetics.co.in/our-doctors/)\n- [Patient education](https://saxenasskinandcosmetics.co.in/patient-education/)\n- [Contact the clinic](https://saxenasskinandcosmetics.co.in/contact-us/)\n`;

  return new Response(body, {
    headers: { 'content-type': 'text/markdown; charset=utf-8' },
  });
};
