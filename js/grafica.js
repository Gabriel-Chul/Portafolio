(function() {
    if (typeof Chart === 'undefined') {
        return;
    }

    var canvas = document.getElementById('skillsChart');
    if (!canvas) {
        return;
    }

    var ctx = canvas.getContext('2d');
    var chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['PHP', 'Laravel', 'JavaScript', 'MySQL', 'Bootstrap', 'APIs'],
            datasets: [{
                label: 'Dominio técnico (0-100)',
                data: [92, 88, 84, 86, 90, 80],
                borderWidth: 2,
                maxBarThickness: 48,
                hoverBorderWidth: 0,
                categoryPercentage: 0.6,
                barPercentage: 0.7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 1200,
                easing: 'easeOutQuart'
            },
            legend: {
                display: false
            },
            tooltips: {
                intersect: false,
                titleFontSize: 14,
                titleFontStyle: 'bold',
                bodyFontSize: 13,
                xPadding: 12,
                yPadding: 12,
                caretPadding: 8
            },
            scales: {
                yAxes: [{
                    ticks: {
                        beginAtZero: true,
                        suggestedMax: 100,
                        stepSize: 20,
                        fontFamily: 'Inter, sans-serif',
                        padding: 8
                    },
                    gridLines: {
                        borderDash: [6, 3],
                        drawBorder: false
                    }
                }],
                xAxes: [{
                    ticks: {
                        fontFamily: 'Inter, sans-serif',
                        padding: 6
                    },
                    gridLines: {
                        display: false,
                        drawBorder: false
                    }
                }]
            }
        }
    });

    var themePalettes = {
        light: {
            background: 'rgba(26, 188, 156, 0.65)',
            border: '#1abc9c',
            hover: 'rgba(22, 160, 133, 0.85)',
            tooltipBg: '#0f172a',
            tooltipColor: '#f8fafc',
            ticks: '#1f2933',
            grid: '#e2e8f0'
        },
        dark: {
            background: 'rgba(34, 211, 238, 0.6)',
            border: '#22d3ee',
            hover: 'rgba(14, 165, 233, 0.85)',
            tooltipBg: '#111c34',
            tooltipColor: '#e2e8f0',
            ticks: '#e2e8f0',
            grid: 'rgba(148, 163, 184, 0.22)'
        }
    };

    var applyChartTheme = function(theme) {
        var palette = themePalettes[theme] || themePalettes.light;
        chart.data.datasets[0].backgroundColor = palette.background;
        chart.data.datasets[0].borderColor = palette.border;
        chart.data.datasets[0].hoverBackgroundColor = palette.hover;
        chart.options.tooltips.backgroundColor = palette.tooltipBg;
        chart.options.tooltips.bodyFontColor = palette.tooltipColor;
        chart.options.tooltips.titleFontColor = palette.tooltipColor;
        chart.options.scales.xAxes[0].ticks.fontColor = palette.ticks;
        chart.options.scales.yAxes[0].ticks.fontColor = palette.ticks;
        chart.options.scales.yAxes[0].gridLines.color = palette.grid;
        chart.update();
    };

    var initialTheme = document.body.getAttribute('data-theme') || 'light';
    applyChartTheme(initialTheme);

    document.addEventListener('themeChange', function(event) {
        var theme = typeof event.detail === 'string' ? event.detail : initialTheme;
        applyChartTheme(theme === 'dark' ? 'dark' : 'light');
    });
})();