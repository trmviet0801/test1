package expo.modules.test1

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.net.URL

class Test1Module : Module() {
  override fun definition() = ModuleDefinition {
    Name("Test1")

    Function("print") {
      return@Function "Hello world! 👋"
    }
  }
}
