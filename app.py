pip install flask matplotlib
from flask import Flask, render_template_string, request, send_file
import matplotlib.pyplot as plt
import io

app = Flask(__name__)

HTML = """
<!doctype html>
<title>Slope & Intercept Visualizer</title>
<h2>Slope & Intercept Visualizer</h2>
<form method="get">
  Slope (m): <input name="m" type="number" step="any" value="{{m}}">
  Intercept (b): <input name="b" type="number" step="any" value="{{b}}">
  <input type="submit" value="Draw">
</form>
<img src="/plot.png?m={{m}}&b={{b}}" style="max-width:600px;">
"""

@app.route('/')
def index():
    m = float(request.args.get('m', 1))
    b = float(request.args.get('b', 0))
    return render_template_string(HTML, m=m, b=b)

@app.route('/plot.png')
def plot_png():
    m = float(request.args.get('m', 1))
    b = float(request.args.get('b', 0))
    fig, ax = plt.subplots(figsize=(6,4))
    x = [-10, 10]
    y = [m*x[0]+b, m*x[1]+b]
    ax.plot(x, y, label=f"y = {m}x + {b}")
    ax.axhline(0, color='gray', lw=0.5)
    ax.axvline(0, color='gray', lw=0.5)
    ax.set_xlim(-10, 10)
    ax.set_ylim(-10, 10)
    ax.grid(True)
    ax.legend()
    buf = io.BytesIO()
    plt.savefig(buf, format='png')
    plt.close(fig)
    buf.seek(0)
    return send_file(buf, mimetype='image/png')

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)