pipeline {
    agent any
    
    environment {
        IMAGE_NAME = 'finance-service-admin-tool'
        CONTAINER_NAME = 'finance-service-admin-tool'
        PORT = '4888'
        REDIS_HOST = '213.136.81.63'
        REDIS_PORT = '6379'
        REDIS_PASSWORD = 'redis123'
        REDIS_DB = 0
        NATS_URL = 'nats://213.136.81.63:4222'
    }
    
    stages {
        stage('Generate .env') {
            steps {
                script {
                    sh '''
                        echo "📝 Creating .env file..."
                        cat > .env <<EOF
PORT=${PORT}
NATS_URL=${NATS_URL}


REDIS_HOST=${REDIS_HOST}
REDIS_PORT=${REDIS_PORT}
REDIS_PASSWORD=${REDIS_PASSWORD}
REDIS_DB=${REDIS_DB}
EOF
                        echo "✅ .env file created"
                    '''
                }
            }
        }
        stage('Build Docker Image') {
            steps {
                script {
                    sh '''
                        echo "🐳 Building Docker image..."
                        docker build -t ${IMAGE_NAME} .
                        echo "✅ Docker image built successfully"
                    '''
                }
            }
        }
        
        stage('Stop Current Container') {
            steps {
                script {
                    sh '''
                        echo "🛑 Stopping current container..."
                        docker stop ${CONTAINER_NAME} || echo "Container not running"
                        docker rm ${CONTAINER_NAME} || echo "Container not found"
                        echo "✅ Current container stopped and removed"
                    '''
                }
            }
        }
        
        stage('Start New Container') {
            steps {
                script {
                    sh '''
                        echo "▶️ Starting new container..."
                        docker run -d \
                            --name ${CONTAINER_NAME} \
                            -p ${PORT}:${PORT} \
                            -e NODE_ENV=production \
                            -e PORT=${PORT} \
                            -e NATS_URL=${NATS_URL} \
                            -e REDIS_HOST=${REDIS_HOST} \
                            -e REDIS_PORT=${REDIS_PORT} \
                            -e REDIS_PASSWORD=${REDIS_PASSWORD} \
                            -e REDIS_DB=${REDIS_DB} \
                            --restart unless-stopped \
                            ${IMAGE_NAME}
                        
                        echo "✅ New container started successfully"
                    '''
                }
            }
        }
        
        stage('Health Check') {
            steps {
                script {
                    sh '''
                        echo "🏥 Performing health check..."
                        sleep 15
                        
                        # Try health check multiple times
                        for i in {1..5}; do
                            echo "Health check attempt $i..."
                            if curl -f http://localhost:${PORT}/explorer; then
                                echo "✅ Health check passed!"
                                break
                            else
                                echo "❌ Health check failed, attempt $i"
                                if [ $i -eq 5 ]; then
                                    echo "❌ All health check attempts failed"
                                    exit 1
                                fi
                                sleep 10
                            fi
                        done
                    '''
                }
            }
        }
    }
    
    post {
        always {
            echo "📊 Pipeline completed - checking final status..."
        }
        success {
            echo '🎉 CI/CD pipeline completed successfully!'
        }
        failure {
            echo '❌ CI/CD pipeline failed!'
            echo '💡 Check Jenkins GitHub integration and repository access'
        }
    }
} 