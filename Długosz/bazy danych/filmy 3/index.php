<?php
require "./connect.php";
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <form action="#" method="post">
    <?php
    if(isset($_POST['dodaj']) && isset($_POST['wybrany'])){
        // var_dump($_POST);
        $sql = "UPDATE filmy SET cena_w_zl=cena_w_zl+0.01 WHERE ID_filmu IN ('". implode("','", $_POST['wybrany'])."')";
        mysqli_query($conn,$sql);
    }
    if(isset($_POST['odejmij']) && isset($_POST['wybrany'])){
        // var_dump($_POST);
        $sql = "UPDATE filmy SET cena_w_zl=cena_w_zl-0.01 WHERE ID_filmu IN ('". implode("','", $_POST['wybrany'])."')";
        mysqli_query($conn,$sql);
    }



    $sql = "SELECT * from filmy ORDER BY Tytul;";
    $result = mysqli_query($conn, $sql);
    if(mysqli_num_rows($result)===0)
        echo "Brak filmów. ";
    else{
        echo "<table>\n";
        echo "<tr>\n";
        echo "<th>Nr</th>\n";
        echo "<th>Tytuł</th>\n";
        echo "<th>Kraj produkcji</th>\n";
        echo "<th>Gatunek</th>\n";
        echo "<th>Cena</th>\n";
        echo "<th><input type=\"submit\" name=\"dodaj\" value=\"+\">\n <input type=\"submit\" name=\"odejmij\" value=\"-\"> <input type=\"submit\" name=\"wszystko\" value=\"Zaznacz Wszystko\"><input type=\"submit\" name=\"nic\" value=\"Odznacz wszystko\"></th>\n";
        // echo "<th><input type=\"submit\" name=\"odejmij\" value=\"-\"></th>\n";
        echo "</tr>\n";
        if(isset($_POST['wszystko'])){
            
        }
        $i = 1;
        while($row = mysqli_fetch_assoc($result)){
            echo "<tr>\n<td>$i</td>\n<td>{$row['Tytul']}</td>\n<td>{$row['Kraj_produkcji']}</td>\n<td>{$row['Gatunek']}</td>\n<td>".number_format($row['Cena_w_zl'], 2)."</td>\n";
            if(isset($_POST['wszystko'])){
                echo "<td><input checked type=\"checkbox\" name=\"wybrany[]\" value=\"{$row['ID_filmu']}\"></td>";
            }
            elseif(isset($_POST['nic'])){
                echo "<td><input type=\"checkbox\" name=\"wybrany[]\" value=\"{$row['ID_filmu']}\"></td>";
            }
            elseif(isset($_POST['wybrany']) && in_array($row['ID_filmu'], $_POST['wybrany']))
                echo "<td><input checked type=\"checkbox\" name=\"wybrany[]\" value=\"{$row['ID_filmu']}\"></td>";
            else
                echo "<td><input type=\"checkbox\" name=\"wybrany[]\" value=\"{$row['ID_filmu']}\"></td>";
            echo "</tr>\n";
            // echo "</tr>\n";
            $i++;
        }
        echo "</table>\n";
    }

    mysqli_close($conn);
    ?>
    </form>
</body>
</html>