import gulp from 'gulp';
import browserSync from 'browser-sync';
import cleanCSS from 'gulp-clean-css';
import autoprefixer from 'gulp-autoprefixer';
import rename from 'gulp-rename';
import dartSass from 'sass';
import gulpSass from 'gulp-sass';
import imagemin from 'gulp-imagemin';
import htmlmin from 'gulp-htmlmin';
import webp from 'gulp-webp';
import newer from 'gulp-newer';
import webpHtmlNosvg from 'gulp-webp-html-nosvg';
import versionNumber from 'gulp-version-number';
import terser from 'gulp-terser';
import sourcemaps from 'gulp-sourcemaps';

const sass = gulpSass(dartSass);


gulp.task('server', function() {

    browserSync({
        server: {
            baseDir: "dist"
        }
    });

    gulp.watch("src/*.html").on('change', browserSync.reload);
    gulp.watch("src/js/*.js").on('change', browserSync.reload);
});

gulp.task('styles', function() {
  return gulp.src("src/scss/**/*.+(scss|sass)")
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: 'compressed' }).on('error', sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS({ compatibility: 'ie8' }))
    .pipe(rename({ basename: "styles", suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest("dist/css"))
    .pipe(browserSync.stream());
});

gulp.task('watch', function() {
    gulp.watch("src/scss/**/*.+(scss|sass|css)", gulp.parallel('styles'));
    gulp.watch("src/*.html").on('change', gulp.parallel('html'));

})

gulp.task('html', function() {
    return gulp.src("src/*.html")
        .pipe(webpHtmlNosvg())
        .pipe(versionNumber({
          'value': '%DT%',
          'append': {
            'key': '_v',
            'cover': 0,
            'to': [
              'css',
              'js',
            ]
          },
          'output': {
            'file': 'version.json'
          }
        }))
        .pipe(htmlmin({ collapseWhitespace: true }))
        .pipe(gulp.dest("dist/"));
});

gulp.task('scripts', function() {
  return gulp.src("src/js/**/*.js")
    .pipe(sourcemaps.init())
    .pipe(terser())
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest("dist/js"));
});

gulp.task('images', function() {
    return gulp.src("src/img/**/*.{jpg,jpeg,png,webp}", {encoding: false})
        .pipe(newer("dest/img/**/*.*"))
        .pipe(webp())
        .pipe(imagemin({
          progressive: true,
          svgoPlugins: [{ removeViewBox: false }],
          interlaced: true,
          optimizationLevel: 3
        }))
        .pipe(gulp.dest("dist/img"))
        .pipe(gulp.src("src/img/**/*.{gif,svg}", {encoding: false}))
        .pipe(newer("dest/img/**/*.*"))
        .pipe(gulp.dest("dist/img"))
});


gulp.task('default', gulp.parallel('watch', 'server', 'styles', 'scripts', 'html', 'images'));