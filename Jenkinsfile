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

        stage('Deploy') {
            steps {
                sh 'find . -maxdepth 1 -mindepth 1 ! -name Jenkinsfile ! -name .git -exec cp -r {} /usr/share/nginx/html/ \\;'
                echo 'Website deployed successfully!'
            }
        }
    }
}