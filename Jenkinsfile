pipeline {
  agent any

  environment {
    IMAGE_NAME = 'a31-jenkins-webhook-demo'
    APP_PORT = '3131'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build Docker Image') {
      steps {
        sh 'docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} -t ${IMAGE_NAME}:latest .'
      }
    }

    stage('Smoke Test') {
      steps {
        sh '''
          docker rm -f a31-smoke-test || true
          docker run -d --name a31-smoke-test -p ${APP_PORT}:3000 ${IMAGE_NAME}:latest
          sleep 3
          curl -f http://localhost:${APP_PORT}/health
          docker rm -f a31-smoke-test
        '''
      }
    }
  }

  post {
    always {
      sh 'docker rm -f a31-smoke-test || true'
    }
  }
}
