from pydantic import BaseModel, Field

SUPPORTED_MODELS = [
    'openai/gpt-oss-120b',
    'openai/gpt-oss-20b',
    'qwen/qwen3.8-27b',
]


class CompareRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=4000)
    model_a: str = Field(...)
    model_b: str = Field(...)
    system_prompt: str | None = Field(default=None, max_length=2000)


class ModelResponse(BaseModel):
    model: str
    content: str
    tokens_in: int
    tokens_out: int
    latency_ms: int


class CompareResponse(BaseModel):
    response_a: ModelResponse
    response_b: ModelResponse
