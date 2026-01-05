module.exports = function (grunt) {
  // Inicializa as configurações
  grunt.initConfig({
    pkg: grunt.file.readJSON("package.json"),

    // Compilação do LESS
    less: {
      development: {
        files: {
          "css/style.css": "less/style.less",
        },
      },
    },

    // Compressão do JavaScript
    uglify: {
      build: {
        files: {
          "dist/script.min.js": ["js/script.js"],
        },
      },
    },
  });

  // Carrega os plugins
  grunt.loadNpmTasks("grunt-contrib-less");
  grunt.loadNpmTasks("grunt-contrib-uglify");

  // Tarefas
  grunt.registerTask("default", ["less", "uglify"]);
};
