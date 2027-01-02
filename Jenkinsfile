pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo 'GitHub code downloaded successfully!'
            }
        }

        stage('Build') {
            steps {
                echo 'Mobile Shop Website build started!'
                echo 'Build completed successfully!'
            }
        }
    }
}