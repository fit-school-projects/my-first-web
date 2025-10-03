const gulp = require('gulp')
const nunjucks = require('gulp-nunjucks')
const prettier = require('gulp-prettier')
 
const pages = [
    { id: 'index', title: 'Index' },
    { id: 'about', title: 'About me' },
    { id: 'hobbies', title: 'Hobbies' },
    { id: 'hobbies-1', title: 'Hiking' },
    { id: 'hobbies-2', title: 'Floorball' },
    { id: 'hobbies-3', title: 'NHL' },
    { id: 'contact', title: 'Contact' },
    { id: 'service', title: 'Services' },
    { id: 'service-1', title: 'Shisha Master' },
    { id: 'service-2', title: 'Fitness Trainer' },
    { id: 'service-3', title: 'Mathematics tutor' }
]

const build = Math.floor(Date.now() / 1000)

pages.forEach(page => {
    gulp.src(`templates/${page.id}.njk`)
        .pipe(nunjucks.compile({id: page.id, title: page.title, build: build}))
        .pipe(prettier({ singleQuote: true }))
        .pipe(gulp.dest('dist'))
})

gulp.src('css/*').pipe(gulp.dest('dist/css'))
gulp.src('img/*').pipe(gulp.dest('dist/img'))

    


