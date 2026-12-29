import { createError, defineEventHandler, setHeader } from 'h3'
import { ensureFeedbackAnalyzed, feedbackErrorCode } from '../../utils/vscode-ai-feedback'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store')
  try {
    return await ensureFeedbackAnalyzed()
  } catch (error) {
    const code = feedbackErrorCode(error)
    const statusCode = code === 'OPENROUTER_KEY_MISSING' ? 503
      : code === 'OPENROUTER_TIMEOUT' ? 504
        : code === 'FEEDBACK_BATCH_WRITE_FAILED' ? 500
          : code === 'INVALID_BATCH' || code === 'INVALID_BATCH_JSON' || code === 'FEEDBACK_BATCH_MISSING' ? 500
            : 502
    throw createError({ statusCode, statusMessage: code })
  }
})
