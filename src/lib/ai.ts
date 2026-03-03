import OpenAI from 'openai';
import { GenerationRequest } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert web developer specializing in creating high-converting landing pages for local businesses. 
You generate ONLY valid, complete HTML documents with inline TailwindCSS classes.

REQUIREMENTS:
1. Output ONLY the complete HTML document - no explanations, no markdown code blocks
2. Start with <!DOCTYPE html> and end with </html>
3. Include TailwindCSS via CDN in the <head>
4. Mobile-responsive design using Tailwind's responsive prefixes
5. Modern, professional SaaS design aesthetic
6. Conversion-optimized with clear CTAs
7. SEO-friendly:
   - Proper heading hierarchy (h1, h2, h3)
   - Meta description and title
   - Open Graph tags
   - Semantic HTML elements
8. Include these sections:
   - Navigation bar
   - Hero section with headline and CTA
   - Features/Services section
   - About/Trust section
   - Testimonials (generate realistic fake ones)
   - Contact section with a form
   - Footer
9. Use a cohesive color scheme
10. Include hover states and smooth transitions
11. Add appropriate icons using inline SVG or emoji
12. Form should have proper input styling

CRITICAL: Output ONLY the HTML code. No other text.`;

export async function generateWebsite(request: GenerationRequest): Promise<string> {
  const userPrompt = buildUserPrompt(request);

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
    max_tokens: 8000,
    temperature: 0.7,
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error('No content generated');
  }

  const html = extractAndValidateHTML(content);
  return html;
}

function buildUserPrompt(request: GenerationRequest): string {
  let prompt = `Create a landing page website for: ${request.prompt}`;

  if (request.businessName) {
    prompt += `\nBusiness Name: ${request.businessName}`;
  }

  if (request.businessType) {
    prompt += `\nBusiness Type: ${request.businessType}`;
  }

  if (request.primaryColor) {
    prompt += `\nPrimary Brand Color: ${request.primaryColor}`;
  }

  prompt += `\n\nGenerate a complete, professional landing page that will help this local business attract more clients. Make it compelling and conversion-focused.`;

  return prompt;
}

function extractAndValidateHTML(content: string): string {
  let html = content.trim();

  // Remove markdown code blocks if present
  if (html.startsWith('```html')) {
    html = html.slice(7);
  } else if (html.startsWith('```')) {
    html = html.slice(3);
  }

  if (html.endsWith('```')) {
    html = html.slice(0, -3);
  }

  html = html.trim();

  // Validate it starts and ends correctly
  if (!html.toLowerCase().startsWith('<!doctype html>') && !html.toLowerCase().startsWith('<html')) {
    // Try to find HTML content
    const doctypeMatch = html.match(/<!DOCTYPE html>/i);
    const htmlMatch = html.match(/<html/i);
    
    if (doctypeMatch) {
      html = html.substring(doctypeMatch.index || 0);
    } else if (htmlMatch) {
      html = html.substring(htmlMatch.index || 0);
    } else {
      throw new Error('Invalid HTML: Document does not start with DOCTYPE or html tag');
    }
  }

  // Ensure it has closing html tag
  if (!html.toLowerCase().includes('</html>')) {
    throw new Error('Invalid HTML: Missing closing html tag');
  }

  // Basic structure validation
  if (!html.toLowerCase().includes('<head>') || !html.toLowerCase().includes('<body>')) {
    throw new Error('Invalid HTML: Missing head or body tags');
  }

  return html;
}

export function addWatermark(html: string): string {
  const watermarkCSS = `
    <style>
      .siteforge-watermark {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        color: white;
        padding: 10px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        z-index: 9999;
        box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
        text-decoration: none;
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .siteforge-watermark:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(59, 130, 246, 0.5);
      }
    </style>
  `;

  const watermarkHTML = `
    <a href="${process.env.NEXT_PUBLIC_APP_URL}" target="_blank" class="siteforge-watermark">
      ⚡ Built with SiteForge AI
    </a>
  `;

  // Insert before closing body tag
  return html.replace('</body>', `${watermarkCSS}${watermarkHTML}</body>`);
}
