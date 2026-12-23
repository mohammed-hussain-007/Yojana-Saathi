pipeline {
  agent any

  parameters {
    choice(name: 'TARGET', choices: ['private', 'public'],
           description: 'private = VirtualBox VM on this laptop, public = AWS EC2 server')
    string(name: 'PUBLIC_HOST', defaultValue: '',
           description: 'Public IPv4 address of the EC2 server (only needed for public)')
  }

  triggers { pollSCM('H/2 * * * *') }

  options {
    disableConcurrentBuilds()         
    timeout(time: 30, unit: 'MINUTES') 
  }

  environment {
    
    IMAGE = "mohammedh06/yojana-saathi:build-${BUILD_NUMBER}"
    AWS_DEFAULT_REGION = 'ap-southeast-2'
  }

  stages {
    stage('Check inputs') {
      steps {
        script {
          if (params.TARGET == 'public' && !params.PUBLIC_HOST?.trim()) {
            error('TARGET is public, so PUBLIC_HOST must be the EC2 public IP address.')
          }
          echo "Deploying ${env.IMAGE} to the ${params.TARGET} server"
        }
      }
    }

    stage('Build image') {
      steps {
        withCredentials([file(credentialsId: 'env-local', variable: 'ENV_LOCAL')]) {
          sh 'docker build --secret id=envlocal,src="$ENV_LOCAL" -t "$IMAGE" .'
        }
      }
    }

    stage('Push image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub',
                         usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
          sh '''
            echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
            docker push "$IMAGE"
          '''
        }
      }
    }

    stage('Apply firewall') {
      steps {
        script {
          if (params.TARGET == 'private') {
            withCredentials([file(credentialsId: 'private-vm-key', variable: 'PRIVATE_KEY')]) {
              sh 'python3 firewall/apply_rules.py private'
            }
          } else {
            withCredentials([usernamePassword(credentialsId: 'aws',
                             usernameVariable: 'AWS_ACCESS_KEY_ID',
                             passwordVariable: 'AWS_SECRET_ACCESS_KEY')]) {
              sh 'python3 firewall/apply_rules.py public'
            }
          }
        }
      }
    }

    stage('Deploy and health check') {
      steps {
        script {
          if (params.TARGET == 'private') {
            withCredentials([file(credentialsId: 'env-docker', variable: 'ENV_FILE'),
                             file(credentialsId: 'private-vm-key', variable: 'PRIVATE_KEY')]) {
              sh 'bash deploy/deploy.sh private "$IMAGE"'
            }
          } else {
            withCredentials([file(credentialsId: 'env-docker', variable: 'ENV_FILE'),
                             file(credentialsId: 'ec2-key', variable: 'PUBLIC_KEY')]) {
              withEnv(["PUBLIC_HOST=${params.PUBLIC_HOST.trim()}"]) {
                sh 'bash deploy/deploy.sh public "$IMAGE"'
              }
            }
          }
        }
      }
    }
  }

  post {
    always {
      sh 'docker logout || true'
      sh 'docker image rm "$IMAGE" || true' 
    }
    success { echo "Live on the ${params.TARGET} server: ${env.IMAGE}" }
    failure { echo 'The pipeline failed. Open the red stage above to see why.' }
  }
}