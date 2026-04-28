function copyCSS(type) {
    let code = "";

    if (type === "spinner") {
        code = `

            <div class="spinner"></div>

            <style>
            .spinner{
            width:50px;
            height:50px;
            border:5px solid white;
            border-top:5px solid transparent;
            border-radius:50%;
            animation:spin 1s linear infinite;
            }
            @keyframes spin{
            from{transform:rotate(0deg);}
            to{transform:rotate(360deg);}
            }
            </style>

            `;
    }

    if (type === "dots") {
        code = `

            <div class="dots">
            <div></div><div></div><div></div>
            </div>

            <style>
            .dots div{
            width:10px;
            height:10px;
            background:white;
            border-radius:50%;
            display:inline-block;
            animation:bounce .6s infinite alternate;
            }
            .dots div:nth-child(2){animation-delay:.2s;}
            .dots div:nth-child(3){animation-delay:.4s;}

            @keyframes bounce{
            from{transform:translateY(0);}
            to{transform:translateY(-15px);}
            }
            </style>

            `;
    }

    if (type === "bars") {
        code = `

            <div class="bars">
            <div></div><div></div><div></div><div></div>
            </div>

            <style>
            .bars div{
            width:5px;
            height:20px;
            background:white;
            display:inline-block;
            margin:2px;
            animation:stretch 1s infinite;
            }
            .bars div:nth-child(2){animation-delay:.2s;}
            .bars div:nth-child(3){animation-delay:.4s;}
            .bars div:nth-child(4){animation-delay:.6s;}

            @keyframes stretch{
            0%,100%{height:20px;}
            50%{height:50px;}
            }
            </style>

            `;
    }

    if (type === "pulse") {
        code = `

            <div class="pulse"></div>

            <style>
            .pulse{
            width:40px;
            height:40px;
            background:white;
            border-radius:50%;
            animation:pulse 1s infinite;
            }
            @keyframes pulse{
            0%{transform:scale(1);opacity:1;}
            100%{transform:scale(1.5);opacity:0;}
            }
            </style>

            `;
    }

    if (type === "ring") {
        code = `

            <div class="ring"></div>

            <style>
            .ring{
            width:50px;
            height:50px;
            border:4px solid transparent;
            border-top:4px solid white;
            border-bottom:4px solid white;
            border-radius:50%;
            animation:spin 1.2s linear infinite;
            }
            @keyframes spin{
            from{transform:rotate(0deg);}
            to{transform:rotate(360deg);}
            }
            </style>

            `;
    }

    navigator.clipboard.writeText(code);
    alert("Full Loader Copied");
    }
