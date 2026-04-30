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
          curl -f http://localhost:5031/
          curl -f http://localhost:3031/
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
