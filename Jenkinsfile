pipeline {
    agent any

    parameters {
        string(name: 'BASE_URL',     defaultValue: '', description: 'UI app URL')
        string(name: 'API_BASE_URL', defaultValue: '', description: 'API URL')
    }

    environment {
        BASE_URL          = "${params.BASE_URL}"
        API_BASE_URL      = "${params.API_BASE_URL}"
    }

    stages {
        stage('Install') {
            steps { bat 'npm ci' }
        }

        stage('Install Browsers') {
            steps { bat 'npx playwright install' }
        }

        stage('Check env') {
            steps {
                bat '''
                  for %%v in (BASE_URL API_BASE_URL) do (
                    if defined %%v (echo %%v is set) else (echo %%v is EMPTY)
                  )
                '''
            }
        }

        stage('Run Tests APIs') {
            steps { bat 'npx playwright test --project=api' }
        }

        stage('Run Tests UI') {
            steps { bat 'npx playwright test --project=ui' }
        }
    }

    post {
        always {
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }
    }
}