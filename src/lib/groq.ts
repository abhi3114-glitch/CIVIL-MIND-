import Groq from 'groq-sdk';

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

if (!apiKey || apiKey === 'gsk_placeholder_replace_with_actual_key') {
  console.warn('Groq API key not configured. AI features will use mock responses.');
}

export const groq = apiKey && apiKey !== 'gsk_placeholder_replace_with_actual_key' 
  ? new Groq({ 
      apiKey,
      dangerouslyAllowBrowser: true 
    })
  : null;

export const GROQ_MODEL = import.meta.env.VITE_GROQ_MODEL || 'llama-3.1-8b-instant';

export async function analyzeConstitutionality(caseDescription: string, jurisdiction: string) {
  if (!groq) {
    return {
      error: 'API key not configured',
      mockResponse: true
    };
  }

  try {
    const prompt = `You are a constitutional law expert analyzing Indian legislation and policies.

Case Description: ${caseDescription}
Jurisdiction: ${jurisdiction}

Provide a comprehensive constitutional analysis including:
1. Summary of constitutional alignment
2. Legality score (0-1) with justification
3. Uncertainty level (0-1)
4. Rights and risks under relevant constitutional articles
5. Potential conflicts with existing laws
6. Relevant constitutional citations and case law

Format your response as JSON with the following structure:
{
  "summary": "detailed summary",
  "legalityScore": 0.0-1.0,
  "uncertainty": 0.0-1.0,
  "rightsRisk": [{"category": "Article X", "level": "low/medium/high", "description": "..."}],
  "conflicts": ["conflict 1", "conflict 2"],
  "citations": [{"title": "...", "section": "...", "relevance": "..."}]
}`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert in Indian constitutional law, providing detailed legal analysis based on the Constitution of India and relevant statutes.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 2000,
      response_format: { type: 'json_object' }
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from API');

    return JSON.parse(response);
  } catch (error) {
    console.error('Error analyzing constitutionality:', error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
      mockResponse: true
    };
  }
}

export async function generatePolicyScenarios(policyDescription: string, targetPopulation: string) {
  if (!groq) {
    return {
      error: 'API key not configured',
      mockResponse: true
    };
  }

  try {
    const prompt = `You are a policy analyst specializing in Indian socio-economic policy.

Policy: ${policyDescription}
Target Population: ${targetPopulation}

Generate 3 scenarios (baseline, conservative, optimistic) with impact analysis across:
- Poverty Rate (BPL)
- Rural Employment
- Health Outcomes Index
- Education Enrollment
- Women Workforce Participation

For each scenario, provide:
1. Assumptions
2. Projected metrics with changes from baseline
3. Positive impacts
4. Negative impacts
5. Uncertain factors

Format as JSON array of scenarios.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a policy simulation expert, providing data-driven scenario analysis for Indian policy initiatives.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: GROQ_MODEL,
      temperature: 0.5,
      max_tokens: 2500,
      response_format: { type: 'json_object' }
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from API');

    return JSON.parse(response);
  } catch (error) {
    console.error('Error generating scenarios:', error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
      mockResponse: true
    };
  }
}

export async function analyzeArgument(claim: string, evidence: string) {
  if (!groq) {
    return {
      error: 'API key not configured',
      mockResponse: true
    };
  }

  try {
    const prompt = `Analyze the following argument for quality, logical consistency, and potential fallacies:

Claim: ${claim}
Evidence: ${evidence}

Provide:
1. Quality score (0-1)
2. List of logical fallacies if any
3. Suggestions for improvement

Format as JSON.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a critical thinking expert, analyzing arguments for logical consistency and quality.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: GROQ_MODEL,
      temperature: 0.3,
      max_tokens: 1000,
      response_format: { type: 'json_object' }
    });

    const response = completion.choices[0]?.message?.content;
    if (!response) throw new Error('No response from API');

    return JSON.parse(response);
  } catch (error) {
    console.error('Error analyzing argument:', error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
      mockResponse: true
    };
  }
}