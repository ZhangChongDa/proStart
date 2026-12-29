import { createError, defineEventHandler, setHeader } from 'h3'
import { feedbackErrorCode, readFeedbackBatch } from '../utils/vscode-ai-feedback'

export default defineEventHandler(async (event) => {
  setHeader(event, 'Cache-Control', 'no-store')
  try {
    return await readFeedbackBatch()
  } catch (error) {
    const code = feedbackErrorCode(error)
    throw createError({
      statusCode: code === 'FEEDBACK_BATCH_MISSING' ? 503 : 500,
      statusMessage: code,
    })
  }
})
