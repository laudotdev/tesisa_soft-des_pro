import devsImg from '../assets/devs-imgs/laurence.jpg';

import '../styles/Devs.css';

const Devs = () => {
    return <>
    {/* FIX: wrapped the whole page in .devs-page so spacing is not put on body.
        Other CSS files also style body/#root, so a page wrapper avoids conflicts. */}
    <div className="devs-page">
        {/* FIX: changed className "content" to "devs-content" because
            LandingPage2.css also has a .content class that was affecting this heading. */}
        <div className="devs-content">
            <h1>FACES BEHIND TESISA</h1>
            <p>A small team building someting meaningful.</p>
        </div>
        <div className="devs">
            <div className="dev-profile">
                <img src={devsImg}
                className="devs-img"
                alt="John Laurence Aramay"
                />
                <h2>John Laurence Aramay</h2>
                <p>Full Stack Developer</p>

                <p className="para">Builds the core logic and keeps Tesisa running. Focused on clean code and practical solutions.</p>
                {/* FIX: real GitHub and Facebook icons using inline SVG.
                    fill="currentColor" makes them match the black CSS color. */}
                <a href="https://github.com/laudotdev" aria-label="GitHub" target="_blank">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                    </svg>
                </a>
                <a href="https:/facebook.com/laudgaf" aria-label="Facebook" target="_blank">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                    </svg>
                </a>
            </div>

            <div className="dev-profile">
                <img src={devsImg}
                className="devs-img"
                alt="John Laurence Aramay"
                />
                <h2>John Laurence Aramay</h2>
                <p>Full Stack Developer</p>

                <p className="para">Builds the core logic and keeps Tesisa running. Focused on clean code and practical solutions.</p>
                {/* FIX: real GitHub and Facebook icons using inline SVG.
                    fill="currentColor" makes them match the black CSS color. */}
                <a href="/devs" aria-label="GitHub">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                    </svg>
                </a>
                <a href="/devs" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                    </svg>
                </a>
            </div>

            <div className="dev-profile">
                <img src={devsImg}
                className="devs-img"
                alt="John Laurence Aramay"
                />
                <h2>John Laurence Aramay</h2>
                <p>Full Stack Developer</p>

                <p className="para">Builds the core logic and keeps Tesisa running. Focused on clean code and practical solutions.</p>
                {/* FIX: real GitHub and Facebook icons using inline SVG.
                    fill="currentColor" makes them match the black CSS color. */}
                <a href="/devs" aria-label="GitHub">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                    </svg>
                </a>
                <a href="/devs" aria-label="Facebook">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                    </svg>
                </a>
            </div>
        </div>
    </div>
    </>
}

export default Devs
