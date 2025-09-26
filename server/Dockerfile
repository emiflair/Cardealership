FROM python:3.12.0-slim-bookworm

# Use key=value form (no warnings) and standard Python env vars
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    APP=/app

WORKDIR $APP

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Install the requirements
COPY requirements.txt $APP/
RUN pip3 install --no-cache-dir -r requirements.txt

# Copy the Django application
COPY . $APP

# Create directories for frontend build and static files
RUN mkdir -p /app/frontend/build /app/static

# Set permissions
RUN chmod +x /app/entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/bin/bash", "/app/entrypoint.sh"]
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "3", "djangoproj.wsgi"]
