Pod::Spec.new do |s|
  s.name         = "Test1"
  s.version      = "0.1.0"
  s.summary      = "Print Hello native module"
  s.description  = "An example native module in Swift for React Native."
  s.homepage     = "https://github.com/trmviet0801/test1"
  s.license      = "MIT"
  s.author       = { "trmviet0801" => "trmviet0801@gmail.com" }
  s.platform     = :ios, "11.0"
  s.source       = { :git => "https://github.com/trmviet0801/test1.git", :tag => "#{s.version}" }
  s.source_files  = "ios/**/*.{h,m,mm,swift}"
  s.requires_arc = true
  s.swift_version = "5.0"
  s.dependency "React-Core"
end
