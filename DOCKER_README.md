# 🐳 Car Dealership - Docker Deployment Guide

This project is fully containerized using Docker and Docker Compose for easy deployment and development.

## 🏗️ Architecture

The application consists of 4 main services:

- **MongoDB** (Port 27017) - Database for storing dealership and review data
- **Node.js API** (Port 3030) - RESTful API for database operations
- **React Frontend** - Built and served by Django
- **Django Backend** (Port 8000) - Main web application server

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Node.js (for frontend building)
- Make (optional, for using Makefile commands)

### Option 1: Using Makefile (Recommended)

```bash
# Start production environment
make up

# Start development environment (with hot reload)
make dev

# Stop all services
make down

# View logs
make logs

# Clean everything
make clean
```

### Option 2: Using Docker Compose Directly

```bash
# Production
npm run build  # Build frontend first
docker-compose up -d

# Development
docker-compose -f docker-compose.dev.yml up -d

# Stop
docker-compose down
```

## 🌐 Access Points

Once running:
- **Main Application**: http://localhost:8000
- **Database API**: http://localhost:3030
- **MongoDB**: localhost:27017

## 📦 Available Commands

| Command | Description |
|---------|-------------|
| `make build` | Build all Docker images |
| `make up` | Start production environment |
| `make dev` | Start development environment |
| `make down` | Stop all services |
| `make logs` | Show container logs |
| `make restart` | Restart all services |
| `make clean` | Stop and remove all volumes |
| `make shell-django` | Open Django container shell |
| `make shell-api` | Open API container shell |
| `make status` | Check service status |

## 🛠️ Development vs Production

### Development Mode (`docker-compose.dev.yml`)
- Volume mounts for hot reloading
- Debug mode enabled
- Detailed logging
- Development-friendly settings

### Production Mode (`docker-compose.yml`)
- Optimized builds
- No volume mounts
- Production settings
- Better resource management

## 📁 Container Structure

```
dealership_mongo     - MongoDB database
dealership_api       - Node.js API server
dealership_django    - Django web application
dealership_network   - Internal Docker network
```

## 🔧 Environment Variables

The Django container uses these environment variables:

- `DJANGO_SUPERUSER_USERNAME=emifeaustin`
- `DJANGO_SUPERUSER_PASSWORD=dealership123`
- `DJANGO_SUPERUSER_EMAIL=emifeaustin0909@gmail.com`
- `BACKEND_URL=http://database_api:3030`
- `SENT_URL=https://sentianalyzer.1zsxdruquzxr.us-south.codeengine.appdomain.cloud`

## 🗄️ Database Management

```bash
# Access MongoDB shell
make db-shell

# Run Django migrations
make db-migrate

# Create Django superuser (done automatically)
docker exec dealership_django python manage.py createsuperuser
```

## 🐛 Troubleshooting

### Common Issues:

1. **Port conflicts**: Ensure ports 8000, 3030, and 27017 are available
2. **Frontend not loading**: Run `make build-frontend` first
3. **Database connection issues**: Check if MongoDB container is healthy
4. **Permission errors**: Ensure Docker has proper permissions

### Debugging:

```bash
# Check container status
docker-compose ps

# View logs
make logs

# Access container shell
make shell-django
make shell-api

# Restart specific service
docker-compose restart django_app
```

## 🔄 Updates and Maintenance

```bash
# Update and rebuild
make down
make build
make up

# Clean rebuild
make clean
make up
```

## 📊 Monitoring

```bash
# Real-time logs
make logs

# Resource usage
docker stats

# Container health
docker-compose ps
```

## 🚀 Production Deployment

For production deployment:

1. Update environment variables
2. Configure reverse proxy (nginx)
3. Set up SSL certificates
4. Configure backup strategies
5. Monitor resource usage

```bash
# Production start
make up
```

## 🔐 Security Notes

- Default superuser credentials should be changed in production
- MongoDB should be properly secured
- Use environment files for sensitive data
- Regular security updates recommended

---

**🎉 Ready to go! Your containerized car dealership application is now running!**