import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  ImageBackground
} from 'react-native';
import { useState } from 'react';

export default function App() {
  // Estados para o valor exibido, operação e controle interno
  const [display, setDisplay] = useState('0');
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [operador, setOperador] = useState('');
  const [resultado, setResultado] = useState('');

  // Função para lidar com clique nos números
  function handleNumberPress(n) {
    if (resultado !== '') {
      // Se já tem resultado, começa novo cálculo
      setNum1(n);
      setNum2('');
      setOperador('');
      setResultado('');
      setDisplay(n);
      return;
    }
    if (!operador) {
      // Monta o primeiro número
      const novoNum1 = num1 + n;
      setNum1(novoNum1);
      setDisplay(novoNum1);
    } else {
      // Monta o segundo número
      const novoNum2 = num2 + n;
      setNum2(novoNum2);
      setDisplay(novoNum2);
    }
  }

  // Função para lidar com clique nos operadores
  function handleOperatorPress(op) {
    if (num1 === '') return;
    if (num2 !== '') {
      // Se já tem dois números, calcula antes de trocar operador
      handleEqualPress();
      setOperador(op);
    } else {
      setOperador(op);
    }
  }

  // Função para calcular o resultado
  function handleEqualPress() {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2) || !operador) {
      setDisplay('Erro');
      setResultado('Erro');
      return;
    }

    let res;
    switch (operador) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      case '/':
        res = n2 !== 0 ? n1 / n2 : 'Erro';
        break;
      default:
        res = 'Erro';
    }

    setResultado(res.toString());
    setDisplay(res.toString());
    setNum1(res.toString());
    setNum2('');
    setOperador('');
  }

  // Função para limpar tudo
  function limparTudo() {
    setNum1('');
    setNum2('');
    setOperador('');
    setResultado('');
    setDisplay('0');
  }

  // Função para adicionar ponto decimal
  function handleDotPress() {
    if (resultado !== '') return;
    if (!operador) {
      if (!num1.includes('.')) {
        const novoNum1 = num1 === '' ? '0.' : num1 + '.';
        setNum1(novoNum1);
        setDisplay(novoNum1);
      }
    } else {
      if (!num2.includes('.')) {
        const novoNum2 = num2 === '' ? '0.' : num2 + '.';
        setNum2(novoNum2);
        setDisplay(novoNum2);
      }
    }
  }

  // Função para apagar último dígito
  function handleBackspace() {
    if (resultado !== '') return;
    if (!operador) {
      const novoNum1 = num1.slice(0, -1);
      setNum1(novoNum1);
      setDisplay(novoNum1 === '' ? '0' : novoNum1);
    } else {
      const novoNum2 = num2.slice(0, -1);
      setNum2(novoNum2);
      setDisplay(novoNum2 === '' ? '0' : novoNum2);
    }
  }

  return (
    // Imagem de fundo do app
    <ImageBackground
      source={require('./assets/fundo.webp')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* Evita que o teclado sobreponha os campos */}
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Ícone da calculadora */}
        <Image source={require('./assets/calculadora.png')} style={styles.image} />

        {/* Título do app com borda */}
        <View style={styles.tituloBox}>
          <Text style={styles.titulo}>Calculadora</Text>
        </View>

        {/* Área de exibição do resultado */}
        <View style={styles.display}>
          <Text style={styles.displayText}>
            {display}
          </Text>
        </View>

        {/* Teclado numérico e operadores */}
        <View style={styles.teclado}>
          <View style={styles.linha}>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('7')}>
              <Text style={styles.buttonText}>7</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('8')}>
              <Text style={styles.buttonText}>8</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('9')}>
              <Text style={styles.buttonText}>9</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOperacao} onPress={() => handleOperatorPress('/')}>
              <Text style={styles.buttonText}>÷</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.linha}>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('4')}>
              <Text style={styles.buttonText}>4</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('5')}>
              <Text style={styles.buttonText}>5</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('6')}>
              <Text style={styles.buttonText}>6</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOperacao} onPress={() => handleOperatorPress('*')}>
              <Text style={styles.buttonText}>×</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.linha}>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('1')}>
              <Text style={styles.buttonText}>1</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('2')}>
              <Text style={styles.buttonText}>2</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('3')}>
              <Text style={styles.buttonText}>3</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOperacao} onPress={() => handleOperatorPress('-')}>
              <Text style={styles.buttonText}>−</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.linha}>
            <TouchableOpacity style={styles.buttonNum} onPress={handleDotPress}>
              <Text style={styles.buttonText}>.</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonNum} onPress={() => handleNumberPress('0')}>
              <Text style={styles.buttonText}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonOperacao} onPress={() => handleOperatorPress('+')}>
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.linha}>
            <TouchableOpacity style={styles.buttonIgual} onPress={handleEqualPress}>
              <Text style={styles.buttonText}>=</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearButton} onPress={limparTudo}>
              <Text style={styles.clearButtonText}>C</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Imagem if.png abaixo do botão vermelho */}
        <Image
          source={require('./assets/if.png')}
          style={styles.ifImage}
          resizeMode="contain"
        />

        {/* Barra de status */}
        <StatusBar style="light" />
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

// Estilos do app
const styles = StyleSheet.create({
  // Estilo para o fundo do app
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  // Container principal
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'transparent', // Para não cobrir o fundo
  },
  // Ícone da calculadora
  image: {
    width: 100,
    height: 100,
    marginBottom: 10,
    marginTop: 60,

  },
  // Título
    tituloBox: {
    borderWidth: 3,
    borderColor: '#000000ff',
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 8,
    marginBottom: 30,
    backgroundColor: 'rgba(30,30,30,0.7)',
    alignSelf: 'center',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffffff',
    textAlign: 'center',
  },
  // Área de exibição do resultado
  display: {
    width: '100%',
    backgroundColor: '#1e1e1e',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'flex-end',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  displayText: {
    fontSize: 40,
    color: '#00FF7F',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  // Teclado numérico
  teclado: {
    width: '100%',
    marginTop: 10,
    marginBottom: 10,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 10,
  },
  buttonNum: {
    backgroundColor: '#222',
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#444',
    elevation: 2,
  },
  buttonOperacao: {
    backgroundColor: '#333',
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 18,
    borderRadius: 30, // Mais arredondado
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#555',
    elevation: 2,
  },
  buttonIgual: {
    backgroundColor: '#008000',
    flex: 2,
    marginHorizontal: 3,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  // Botão de limpar
  clearButton: {
    backgroundColor: '#d32f2f',
    flex: 1,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  // Imagem if.png abaixo do botão vermelho
  ifImage: {
    width: 200,
    height: 100,
    marginTop: 10,
    alignSelf: 'center',
  },
});

