const esbuild = require( "esbuild" );

const isWatch = process.argv.includes( "--watch" );

const usalBanner = [
	"/*!",
	" * Ultimate Scroll Animation Library (USAL) v2.0.1 - https://github.com/usaljs/usal",
	" * Copyright (c) 2025 Italo Almeida",
	" *",
	" * MIT License",
	" *",
	" * Permission is hereby granted, free of charge, to any person obtaining a copy",
	" * of this software and associated documentation files (the \"Software\"), to deal",
	" * in the Software without restriction, including without limitation the rights",
	" * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell",
	" * copies of the Software, and to permit persons to whom the Software is",
	" * furnished to do so, subject to the following conditions:",
	" *",
	" * The above copyright notice and this permission notice shall be included in all",
	" * copies or substantial portions of the Software.",
	" *",
	" * THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR",
	" * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,",
	" * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE",
	" * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER",
	" * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,",
	" * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE",
	" * SOFTWARE.",
	" */",
].join( "\n" );

const builds = [
	// USAL JS
	{
		entryPoints: ["node_modules/usal/usal.min.js"],
		outfile: "public/js/usal.js",
		minify: false,
		banner: { js: usalBanner },
	},
	{
		entryPoints: ["node_modules/usal/usal.min.js"],
		outfile: "public/js/usal.min.js",
		minify: true,
		banner: { js: usalBanner },
	},
	// RAWA Admin CSS
	{
		entryPoints: ["develop/admin/css/rawa-admin.css"],
		outfile: "admin/css/rawa-admin.css",
		minify: false,
	},
	{
		entryPoints: ["develop/admin/css/rawa-admin.css"],
		outfile: "admin/css/rawa-admin.min.css",
		minify: true,
	},
	// RAWA Public JS
	{
		entryPoints: ["develop/public/js/rawa.js"],
		outfile: "public/js/rawa.js",
		minify: false,
	},
	{
		entryPoints: ["develop/public/js/rawa.js"],
		outfile: "public/js/rawa.min.js",
		minify: true,
	},
	// RAWA Settings CSS
	{
		entryPoints: ["develop/admin/css/rawa-settings.css"],
		outfile: "admin/css/rawa-settings.css",
		minify: false,
	},
	{
		entryPoints: ["develop/admin/css/rawa-settings.css"],
		outfile: "admin/css/rawa-settings.min.css",
		minify: true,
	},
	// RAWA Admin JS
	{
		entryPoints: ["develop/admin/js/rawa-admin.js"],
		outfile: "admin/js/rawa-admin.js",
		minify: false,
	},
	{
		entryPoints: ["develop/admin/js/rawa-admin.js"],
		outfile: "admin/js/rawa-admin.min.js",
		minify: true,
	},
	// SiteOrigin Admin JS
	{
		entryPoints: ["develop/admin/js/siteorigin-admin.js"],
		outfile: "admin/js/siteorigin-admin.js",
		minify: false,
	},
	{
		entryPoints: ["develop/admin/js/siteorigin-admin.js"],
		outfile: "admin/js/siteorigin-admin.min.js",
		minify: true,
	},
	// Gutenberg Admin JS
	{
		entryPoints: ["develop/admin/js/gutenberg-admin.js"],
		outfile: "admin/js/gutenberg-admin.js",
		minify: false,
		loader: {
			".js": "jsx",
		},
	},
	{
		entryPoints: ["develop/admin/js/gutenberg-admin.js"],
		outfile: "admin/js/gutenberg-admin.min.js",
		minify: true,
		loader: {
			".js": "jsx",
		},
	},
	];

	async function build() {
		for (const config of builds) {
			await esbuild.build( config );
		}
		console.log( "Build completed" );
	}

	async function watch() {
		const watchers = builds.map( ( config ) =>
			esbuild.context( config ).then( ( ctx ) => ctx.watch() )
		);
		await Promise.all( watchers );
		console.log( "Watching for changes..." );
	}

	if (isWatch) {
		watch();
	} else {
		build().catch( console.error );
	}
