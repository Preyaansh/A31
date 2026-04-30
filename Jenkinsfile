pipeline {
  agent any

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Build A27 Containers') {
      steps {
        sh 'docker compose build'
      }
    }

    stage('Run A27 Stack') {
      steps {
        sh 'docker compose up -d'
      }
    }

    stage('Smoke Test') {
      steps {
        sh '''
          sleep 10
          docker exec a31-backend wget -qO- http://localhost:5000/students
          docker exec a31-frontend wget -qO- http://localhost:3000/
        '''
      }
    }
  }

  post {
    always {
      sh 'docker compose ps'
    }
  }
}
