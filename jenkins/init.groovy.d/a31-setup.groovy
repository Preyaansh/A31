import jenkins.model.Jenkins
import jenkins.install.InstallState
import hudson.plugins.git.BranchSpec
import hudson.plugins.git.GitSCM
import hudson.plugins.git.UserRemoteConfig
import org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition
import org.jenkinsci.plugins.workflow.job.WorkflowJob

def jenkins = Jenkins.get()

jenkins.setSecurityRealm(null)
jenkins.setAuthorizationStrategy(null)

def location = jenkins.getExtensionList('jenkins.model.JenkinsLocationConfiguration')[0]
location.setUrl('https://uneffectible-sinistrorsely-florentina.ngrok-free.dev/')
location.save()

def jobName = 'A31'
def job = jenkins.getItem(jobName)
if (job == null) {
  job = jenkins.createProject(WorkflowJob, jobName)
}

def repo = 'https://github.com/Preyaansh/A31.git'
def scm = new GitSCM(
  [new UserRemoteConfig(repo, null, null, null)],
  [new BranchSpec('*/main')],
  false,
  [],
  null,
  null,
  []
)

def definition = new CpsScmFlowDefinition(scm, 'Jenkinsfile')
definition.setLightweight(true)
job.setDefinition(definition)

try {
  def triggerClass = this.class.classLoader.loadClass('com.cloudbees.jenkins.GitHubPushTrigger')
  def trigger = triggerClass.getDeclaredConstructor().newInstance()
  job.addTrigger(trigger)
} catch (Throwable ignored) {
  println('GitHub trigger plugin was not available during init; job can still be triggered manually.')
}

job.save()
jenkins.setInstallState(InstallState.RUNNING)
jenkins.save()
