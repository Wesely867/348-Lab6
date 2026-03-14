<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $input = $_POST["size"];

    echo "<table border='1'>";
    for ($i= 0; $i<= $input; $i++) {
        echo "<th>" . $i . "</th>";
    }
    for ($i= 1; $i<= $input; $i++) {
        echo "<tr>";
        echo "<th>" . $i . "</th>";
        for ($j = 1; $j <= $input; $j++) {
            echo "<td>" . ($i * $j) . "</td>";
        }
        echo "</tr>";
    }
    
    echo "</table>";
}

?>