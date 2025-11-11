# CIVIL MIND - Hybrid Constitutional Governance Platform

AI-augmented governance platform for transparent democracy, constitutional analysis, policy simulation, and evidence-based deliberation aligned with Indian Constitution and laws.

## Features

- **Constitutional Interpreter**: AI-powered legal analysis with constitutional alignment
- **Policy Simulator**: Impact modeling with scenario comparison
- **Anti-Corruption Auditor**: Risk detection and procurement oversight
- **Evidence-Based Public Square**: Structured deliberation with quality metrics

## Technology Stack

- **Frontend**: React + TypeScript + Vite
- **UI**: shadcn/ui + Tailwind CSS
- **AI**: Groq API (Llama 3.1-8b-instant)
- **Deployment**: Vercel

## Setup

1. Clone the repository:
```bash
git clone https://github.com/abhi3114-glitch/CIVIL-MIND-.git
cd CIVIL-MIND-
```

2. Install dependencies:
```bash
pnpm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Groq API key:
```
VITE_GROQ_API_KEY=your_actual_groq_api_key
```

4. Run development server:
```bash
pnpm run dev
```

5. Build for production:
```bash
pnpm run build
```

## Deployment

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable: `VITE_GROQ_API_KEY`
4. Deploy

Or use Vercel CLI:
```bash
vercel --prod
```

## Environment Variables

- `VITE_GROQ_API_KEY`: Your Groq API key
- `VITE_GROQ_MODEL`: AI model (default: llama-3.1-8b-instant)

## License

MIT

## Disclaimer

This system provides structured analysis and options, not legal advice. All decisions require human review and accountability.