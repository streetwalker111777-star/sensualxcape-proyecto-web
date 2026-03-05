/**
 * Moderation MCP
 * Valida reglas de SensualXcape (compliance explícito, palabras).
 */
export class ModerationMCP {
    private static forbiddenKeywords = ["explícito", "porno", "xxx", "prostitución"];

    /**
     * Auto-scan payload para pre-flagging (draft -> rejected)
     */
    static checkContent(text: string): { isSafe: boolean; reason?: string } {
        const textLower = text.toLowerCase();
        for (const keyword of this.forbiddenKeywords) {
            if (textLower.includes(keyword)) {
                return { isSafe: false, reason: `Contiene palabra prohibida de categoría SensualXcape.` };
            }
        }
        return { isSafe: true };
    }

    /**
     * Simula la validación de una imagen
     */
    static async analyzeImage(url: string): Promise<{ isSafe: boolean, confidence: number }> {
        // Mock de llamada a Computer Vision / Rekognition
        return { isSafe: true, confidence: 0.98 };
    }
}
