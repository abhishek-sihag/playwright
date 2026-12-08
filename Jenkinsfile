pipeline {
    agent any

    environment {
    BASE_URL       = credentials('base-url')
    API_BASE_URL   = credentials('api-base-url')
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
                  for %%v in (BASE_URL API_BASE_URL CUSTOMER_EMAIL ADMIN_EMAIL CUSTOMER_PASSWORD ADMIN_PASSWORD) do (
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