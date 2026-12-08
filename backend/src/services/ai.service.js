
require('dotenv').config();

async function analyzeWithAI(metrics, issues) {

    // Check API Key
    if (!process.env.OPENAI_API_KEY) {
        return {
            available: false,
            message: 'AI API key not configured'
        };
    }

    try {
        const response = await fetch(
            'https://api.openai.com/v1/chat/completions',
            {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                    'Authorization':
                        `Bearer ${process.env.OPENAI_API_KEY}`
                },

                body: JSON.stringify({
                    model: process.env.AI_MODEL || 'gpt-4o-mini',

                    messages: [
                        {
                            role: 'system',
                            content: `You are a system monitoring assistant.
                            Analyze computer performance metrics.
                            Return valid JSON with:
                            summary, problems, recommendations.`
                        },
                        {
                            role: 'user',
                            content: JSON.stringify({
                                metrics,
                                detectedIssues: issues
                            })
                        }
                    ],

                    response_format: {
                        type: 'json_object'
                    },

                    temperature: 0.3
                })
            }
        );

        if (!response.ok) {
            throw new Error(
                `AI API failed: ${response.status}`
            );
        }

        const data = await response.json();

        const result = JSON.parse(
            data.choices[0].message.content
        );

        return {
            available: true,
            analysis: result
        };

    } catch (error) {
        console.error('AI Service Error:', error);

        throw error;
    }
}

module.exports = {
    analyzeWithAI
};
