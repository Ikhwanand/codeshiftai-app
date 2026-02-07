"""Code conversation API endpoints"""

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
import json

from ..schemas import (
    CodeConversionRequest,
    CodeConversionResponse,
)
from ..agent import convert_code_async, convert_code_stream

router = APIRouter(prefix="/api", tags=["Code Conversion"])


@router.post(
    "/convert",
    response_model=CodeConversionResponse,
    summary="Convert code between programming languages",
    description="Converts source code from one programming language to another using AI.",
)
async def convert_code_endpoint(
    request: CodeConversionRequest,
) -> CodeConversionResponse:
    """Convert code from one programming language to another.

    Args:
        request (CodeConversionRequest): The request containing the source code and target language.

    Returns:
        CodeConversionResponse: The response containing the converted code.
    """
    try:
        # Validate that languages are different
        if request.source_language == request.target_language:
            return CodeConversionResponse(
                converted_code=request.source_code,
                source_language=request.source_language,
                target_language=request.target_language,
                success=True,
            )

        converted_code = await convert_code_async(
            source_code=request.source_code,
            source_language=request.source_language,
            target_language=request.target_language,
            preserve_comments=request.preserve_comments,
        )

        return CodeConversionResponse(
            converted_code=converted_code,
            source_language=request.source_language,
            target_language=request.target_language,
            success=True,
        )
    except Exception as e:
        return CodeConversionResponse(
            converted_code="",
            source_language=request.source_language,
            target_language=request.target_language,
            success=False,
            error=str(e),
        )


@router.post(
    "/convert/stream",
    summary="Stream code conversion",
    description="Converts code with streaming response for real-time output.",
)
async def convert_code_stream_endpoint(request: CodeConversionRequest):
    """
    Convert code with streaming response.

    Returns a Server-sent Events (SSE) stream of the converted code.
    """

    def generate():
        try:
            for chunk in convert_code_stream(
                source_code=request.source_code,
                source_language=request.source_language,
                target_language=request.target_language,
                preserve_comments=request.preserve_comments,
            ):
                # Send as SSE format
                yield f"data: {json.dumps({'content': chunk})}\n\n"

            # Send completion event
            yield f"data: {json.dumps({'done': True})}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'error': str(e)})}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )
