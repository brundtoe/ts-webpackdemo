// noinspection WebpackConfigHighlighting

const path = require('path')
const HtmlWebPackPlugin = require('html-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')

// Indlæs .env (Node >= 20.12 indbygget, kræver ikke dotenv)
try {
  process.loadEnvFile(path.resolve(__dirname, '.env'))
} catch (error) {
  console.warn('webpack.config.js: .env blev ikke fundet - kopier .env.example til .env')
}

// BaseX credentials anvendes kun af dev-serverens proxy (Node) og indsættes ikke i bundlet.
// I Docker håndteres /rest/ af nginx (se nginx/templates/default.conf.template).
const { BASEX_USERNAME, BASEX_PASSWORD } = process.env
const basexAuthHeader = BASEX_USERNAME && BASEX_PASSWORD
  ? { Authorization: `Basic ${Buffer.from(`${BASEX_USERNAME}:${BASEX_PASSWORD}`).toString('base64')}` }
  : undefined
if (!basexAuthHeader) {
  console.warn('webpack.config.js: BASEX_USERNAME/BASEX_PASSWORD mangler i .env - /rest proxy sender ingen credentials')
}

const webpackConfig = {
  mode: 'development',
  watchOptions: {
    ignored: ['node_modules/**']
  },
  devtool: 'eval-cheap-module-source-map',
  entry: {
    index: path.resolve(__dirname, './src/page-index/index.ts'),
    bookstore: path.resolve(__dirname,'./src/page-bookstore/main.ts' ),
    geoloc: path.resolve(__dirname,'./src/page-geoloc/main.ts' ),
    promise: path.resolve(__dirname,'./src/page-promise/main.ts' ),
    xmldemo: path.resolve(__dirname,'./src/page-xmldemo/main.ts' ),
    xmlhttp: path.resolve(__dirname,'./src/page-xmlhttp/main.ts' ),
    authors: path.resolve(__dirname,'./src/page-authors/main.ts')
  },
  output: {
    hashDigestLength: 8,
    path: path.resolve(__dirname, 'dist'),
    filename: '[name][fullhash].js'
  },
  devServer: {
    //contentBase: path.resolve(__dirname, './dist'),
    port: 3000,
    hot: true,
    proxy: [
      {
        // Samme rolle som nginx i Docker: /rest/* videresendes til BaseX med credentials
        context: ['/rest'],
        target: 'http://localhost:8080',
        headers: basexAuthHeader
      }
    ]
  },
  module: {
    rules: [
      {
        test: /\.html$/i,
        loader: 'html-loader',
        options: {
          esModule: false,
        },
      },
      {
        test: /\.(ts|tsx)?$/,
        loader: 'ts-loader',
        exclude: /node_modules/
      },
      {
        test: [/(\.css$|\.scss$)/],
        use: ['style-loader', 'css-loader']
      },
      {
        test: /\.(png|jpg|gif|svg)$/,
        type: 'asset/resource'
      }
    ]
  },
  resolve: {
    extensions: [
      '.tsx',
      '.ts',
      '.js',
      '.jsx'
    ]
  },
  plugins: [
    new CleanWebpackPlugin(),
    new CopyWebpackPlugin(
      {
        patterns: [
          {
            from: path.resolve(__dirname, './src/assets/images'),
            to: path.resolve(__dirname, './dist/assets/images')
          },
          {
            from: path.resolve(__dirname, './src/assets/data'),
            to: path.resolve(__dirname, './dist/assets/data')
          }
        ]
      }),
  ],
  optimization: {
    splitChunks: {
      chunks: 'all'
    }
  }
}

const files = ['index', 'bookstore', 'geoloc', 'promise', 'xmldemo', 'xmlhttp', 'authors']

files.forEach((file) => {
  webpackConfig.plugins.push(
    new HtmlWebPackPlugin({
      filename: `${file}.html`,
      template: path.resolve(__dirname, `./src/page-${file}/tmpl.ejs`),
      chunks: [file.replace(/-(\w)/g, (match, c) => c.toLowerCase())]
    })
  )
})

module.exports = webpackConfig
