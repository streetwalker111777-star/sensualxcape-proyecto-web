'use server';

// MCP Context: This action acts as the bridge to the Moderation MCP
// In a real agentic setup, this Server Action invokes the local Python/Go MCP server.
// Here we mock the behavior of sending content for analysis.

export async function submitForModeration(formData: FormData) {
    const title = formData.get('title') as string;
    const bio = formData.get('bio') as string;

    if (!title || !bio) {
        return { success: false, error: 'Faltan campos obligatorios.' };
    }

    // MCP Simulation Check
    const vulgarKeywords = ['prostitución', 'sexo explícito', 'xxx'];
    const hasViolations = vulgarKeywords.some((word) =>
        bio.toLowerCase().includes(word) || title.toLowerCase().includes(word)
    );

    if (hasViolations) {
        // Simulated instant rejection
        return {
            success: false,
            status: 'REJECTED',
            flags: 1,
            message: 'Contenido restringido detectado. El servidor abortó la operación.'
        };
    }

    // Send to Pending State in Database (Simulated)
    return {
        success: true,
        status: 'PENDING',
        flags: 0,
        message: 'Enviado a moderación exitosamente. Ticket creado.'
    };
}
