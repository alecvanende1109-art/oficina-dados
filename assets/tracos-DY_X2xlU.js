var e={"somar-em-qual-eixo":[[[`import numpy as np
m = np.array([[1, 2, 3], [4, 5, 7]])
r = m.sum(axis=0)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[1, 2, 3]`,`[4, 5, 7]`]]]],0],[3,[[`m`,1],[`r`,`[5, 7, 10]`]],0,0,0],[4,0,0,0,11]]],[`import numpy as np
m = np.array([[1, 2, 3], [4, 5, 7]])
r = m.sum(axis=1)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[1, 2, 3]`,`[4, 5, 7]`]]]],0],[3,[[`m`,1],[`r`,`[6, 16]`]],0,0,0],[4,0,0,0,8]]],[`import numpy as np
m = np.array([[1, 2, 3], [4, 5, 7]])
r = m.sum()
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[1, 2, 3]`,`[4, 5, 7]`]]]],0],[3,[[`m`,1],[`r`,`22`]],0,0,0],[4,0,0,0,3]]]],[[`import numpy as np
m = np.array([[2, 0, 5], [3, 8, 1]])
r = m.sum(axis=0)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[2, 0, 5]`,`[3, 8, 1]`]]]],0],[3,[[`m`,1],[`r`,`[5, 8, 6]`]],0,0,0],[4,0,0,0,10]]],[`import numpy as np
m = np.array([[2, 0, 5], [3, 8, 1]])
r = m.sum(axis=1)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[2, 0, 5]`,`[3, 8, 1]`]]]],0],[3,[[`m`,1],[`r`,`[7, 12]`]],0,0,0],[4,0,0,0,8]]],[`import numpy as np
m = np.array([[2, 0, 5], [3, 8, 1]])
r = m.sum()
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[2, 0, 5]`,`[3, 8, 1]`]]]],0],[3,[[`m`,1],[`r`,`19`]],0,0,0],[4,0,0,0,3]]]],[[`import numpy as np
m = np.array([[10, 20, 30], [1, 2, 4]])
r = m.sum(axis=0)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[10, 20, 30]`,`[1, 2, 4]`]]]],0],[3,[[`m`,1],[`r`,`[11, 22, 34]`]],0,0,0],[4,0,0,0,13]]],[`import numpy as np
m = np.array([[10, 20, 30], [1, 2, 4]])
r = m.sum(axis=1)
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[10, 20, 30]`,`[1, 2, 4]`]]]],0],[3,[[`m`,1],[`r`,`[60, 7]`]],0,0,0],[4,0,0,0,8]]],[`import numpy as np
m = np.array([[10, 20, 30], [1, 2, 4]])
r = m.sum()
print(r.tolist())`,[[1,[],null,[],0],[2,[[`m`,1]],0,[[1,[`l`,``,[`[10, 20, 30]`,`[1, 2, 4]`]]]],0],[3,[[`m`,1],[`r`,`67`]],0,0,0],[4,0,0,0,3]]]]],"mudar-a-forma":[[[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(3, 4)
print(m[2, 1])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2, 3]`,`[4, 5, 6, 7]`,`[8, 9, 10, 11]`]]]],0],[4,0,0,0,2]]],[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(4, 3)
print(m[2, 1])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2]`,`[3, 4, 5]`,`[6, 7, 8]`,`[9, 10, 11]`]]]],0],[4,0,0,0,2]]],[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(3, 4)
print(m[1, 2])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2, 3]`,`[4, 5, 6, 7]`,`[8, 9, 10, 11]`]]]],0],[4,0,0,0,2]]]],[[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(3, 4)
print(m[1, 2])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2, 3]`,`[4, 5, 6, 7]`,`[8, 9, 10, 11]`]]]],0],[4,0,0,0,2]]],[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(4, 3)
print(m[1, 2])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2]`,`[3, 4, 5]`,`[6, 7, 8]`,`[9, 10, 11]`]]]],0],[4,0,0,0,2]]],[`import numpy as np
a = np.arange(0, 12)
m = a.reshape(3, 4)
print(m[2, 1])`,[[1,[],null,[],0],[2,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`]],0,0,0],[3,[[`a`,`[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]`],[`m`,1]],0,[[1,[`l`,``,[`[0, 1, 2, 3]`,`[4, 5, 6, 7]`,`[8, 9, 10, 11]`]]]],0],[4,0,0,0,2]]]],[[`import numpy as np
a = np.arange(10, 22)
m = a.reshape(3, 4)
print(m[2, 1])`,[[1,[],null,[],0],[2,[[`a`,`[10, 11, 12, …, 21]`]],0,0,0],[3,[[`a`,`[10, 11, 12, …, 21]`],[`m`,1]],0,[[1,[`l`,``,[`[10, 11, 12, 13]`,`[14, 15, 16, 17]`,`[18, 19, 20, 21]`]]]],0],[4,0,0,0,3]]],[`import numpy as np
a = np.arange(10, 22)
m = a.reshape(4, 3)
print(m[2, 1])`,[[1,[],null,[],0],[2,[[`a`,`[10, 11, 12, …, 21]`]],0,0,0],[3,[[`a`,`[10, 11, 12, …, 21]`],[`m`,1]],0,[[1,[`l`,``,[`[10, 11, 12]`,`[13, 14, 15]`,`[16, 17, 18]`,`[19, 20, 21]`]]]],0],[4,0,0,0,3]]],[`import numpy as np
a = np.arange(10, 22)
m = a.reshape(3, 4)
print(m[1, 2])`,[[1,[],null,[],0],[2,[[`a`,`[10, 11, 12, …, 21]`]],0,0,0],[3,[[`a`,`[10, 11, 12, …, 21]`],[`m`,1]],0,[[1,[`l`,``,[`[10, 11, 12, 13]`,`[14, 15, 16, 17]`,`[18, 19, 20, 21]`]]]],0],[4,0,0,0,3]]]]],"formas-que-se-esticam":[[[`import numpy as np
a = np.ones((3, 1))
b = np.ones(4)
r = a + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0, 2.0, 2.0, 2.0]`,`[2.0, 2.0, 2.0, 2.0]`,`[2.0, 2.0, 2.0, 2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((3, 1))
b = np.ones(4)
r = a + 1
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0]`,`[2.0]`,`[2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((3, 1))
b = np.ones(4)
r = 1 + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0]`],[`r`,`[2.0, 2.0, 2.0, 2.0]`]],0,0,0],[5,0,0,0,5]]]],[[`import numpy as np
a = np.ones((2, 1))
b = np.ones(5)
r = a + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0, 2.0, 2.0, 2.0, 2.0]`,`[2.0, 2.0, 2.0, 2.0, 2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((2, 1))
b = np.ones(5)
r = a + 1
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0]`,`[2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((2, 1))
b = np.ones(5)
r = 1 + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0, 1.0, 1.0, 1.0]`],[`r`,`[2.0, 2.0, 2.0, 2.0, 2.0]`]],0,0,0],[5,0,0,0,5]]]],[[`import numpy as np
a = np.ones((4, 1))
b = np.ones(2)
r = a + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0, 2.0]`,`[2.0, 2.0]`,`[2.0, 2.0]`,`[2.0, 2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((4, 1))
b = np.ones(2)
r = a + 1
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0]`],[`r`,2]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`,`[1.0]`]]],[2,[`l`,``,[`[2.0]`,`[2.0]`,`[2.0]`,`[2.0]`]]]],0],[5,0,0,0,7]]],[`import numpy as np
a = np.ones((4, 1))
b = np.ones(2)
r = 1 + b
print(r.shape)`,[[1,[],null,[],0],[2,[[`a`,1]],0,[[1,[`l`,``,[`[1.0]`,`[1.0]`,`[1.0]`,`[1.0]`]]]],0],[3,[[`a`,1],[`b`,`[1.0, 1.0]`]],0,0,0],[4,[[`a`,1],[`b`,`[1.0, 1.0]`],[`r`,`[2.0, 2.0]`]],0,0,0],[5,0,0,0,5]]]]],"escala-aprendida-no-treino":[[[`from sklearn.preprocessing import MinMaxScaler
treino = [[10], [20], [30]]
teste = [[20], [40]]
e = MinMaxScaler().fit(treino)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]],[3,[`l`,``,[`[0.5]`,`[1.5]`]]]],0],[6,0,0,0,11]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[10], [20], [30]]
teste = [[20], [40]]
e = MinMaxScaler().fit(treino)
r = e.fit_transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]],[3,[`l`,``,[`[0.0]`,`[1.0]`]]]],0],[6,0,0,0,11]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[10], [20], [30]]
teste = [[20], [40]]
e = MinMaxScaler().fit(treino + teste)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[10]`,`[20]`,`[30]`]]],[2,[`l`,``,[`[20]`,`[40]`]]],[3,[`l`,``,[`[0.3333333333333333]`,`[1.0]`]]]],0],[6,0,0,0,12]]]],[[`from sklearn.preprocessing import MinMaxScaler
treino = [[0], [50], [100]]
teste = [[25], [120]]
e = MinMaxScaler().fit(treino)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]],[3,[`l`,``,[`[0.25]`,`[1.2]`]]]],0],[6,0,0,0,12]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[0], [50], [100]]
teste = [[25], [120]]
e = MinMaxScaler().fit(treino)
r = e.fit_transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]],[3,[`l`,``,[`[0.0]`,`[1.0]`]]]],0],[6,0,0,0,11]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[0], [50], [100]]
teste = [[25], [120]]
e = MinMaxScaler().fit(treino + teste)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[0]`,`[50]`,`[100]`]]],[2,[`l`,``,[`[25]`,`[120]`]]],[3,[`l`,``,[`[0.20833333333333334]`,`[1.0]`]]]],0],[6,0,0,0,12]]]],[[`from sklearn.preprocessing import MinMaxScaler
treino = [[2], [4], [6]]
teste = [[3], [8]]
e = MinMaxScaler().fit(treino)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]],[3,[`l`,``,[`[0.25]`,`[1.5]`]]]],0],[6,0,0,0,12]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[2], [4], [6]]
teste = [[3], [8]]
e = MinMaxScaler().fit(treino)
r = e.fit_transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]],[3,[`l`,``,[`[0.0]`,`[1.0]`]]]],0],[6,0,0,0,11]]],[`from sklearn.preprocessing import MinMaxScaler
treino = [[2], [4], [6]]
teste = [[3], [8]]
e = MinMaxScaler().fit(treino + teste)
r = e.transform(teste)
print(r.ravel().round(2).tolist())`,[[1,[],null,[],0],[2,[[`treino`,1]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]]],0],[3,[[`treino`,1],[`teste`,2]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]]],0],[4,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`]],0,0,0],[5,[[`treino`,1],[`teste`,2],[`e`,`MinMaxScaler`],[`r`,3]],0,[[1,[`l`,``,[`[2]`,`[4]`,`[6]`]]],[2,[`l`,``,[`[3]`,`[8]`]]],[3,[`l`,``,[`[0.16666666666666669]`,`[1.0]`]]]],0],[6,0,0,0,12]]]]],"dividir-antes-de-treinar":[[[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(40))
treino, teste = dividir(X, test_size=0.25, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 39]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 39]`],[`treino`,`[0, 1, 2, …, 29]`],[`teste`,`[30, 31, 32, …, 39]`]],0,0,0],[5,0,0,0,6]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(40))
teste, treino = dividir(X, test_size=0.25, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 39]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 39]`],[`teste`,`[0, 1, 2, …, 29]`],[`treino`,`[30, 31, 32, …, 39]`]],0,0,0],[5,0,0,0,6]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(40))
treino, teste = dividir(X, test_size=0.25, shuffle=False)
print(len(X), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 39]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 39]`],[`treino`,`[0, 1, 2, …, 29]`],[`teste`,`[30, 31, 32, …, 39]`]],0,0,0],[5,0,0,0,6]]]],[[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(50))
treino, teste = dividir(X, test_size=0.2, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 49]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 49]`],[`treino`,`[0, 1, 2, …, 39]`],[`teste`,`[40, 41, 42, …, 49]`]],0,0,0],[5,0,0,0,6]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(50))
teste, treino = dividir(X, test_size=0.2, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 49]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 49]`],[`teste`,`[0, 1, 2, …, 39]`],[`treino`,`[40, 41, 42, …, 49]`]],0,0,0],[5,0,0,0,6]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(50))
treino, teste = dividir(X, test_size=0.2, shuffle=False)
print(len(X), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 49]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 49]`],[`treino`,`[0, 1, 2, …, 39]`],[`teste`,`[40, 41, 42, …, 49]`]],0,0,0],[5,0,0,0,6]]]],[[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(30))
treino, teste = dividir(X, test_size=0.3, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 29]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 29]`],[`treino`,`[0, 1, 2, …, 20]`],[`teste`,`[21, 22, 23, 24, 25, 26, 27, 28, 29]`]],0,0,0],[5,0,0,0,5]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(30))
teste, treino = dividir(X, test_size=0.3, shuffle=False)
print(len(treino), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 29]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 29]`],[`teste`,`[0, 1, 2, …, 20]`],[`treino`,`[21, 22, 23, 24, 25, 26, 27, 28, 29]`]],0,0,0],[5,0,0,0,5]]],[`from sklearn import model_selection
dividir = model_selection.train_test_split
X = list(range(30))
treino, teste = dividir(X, test_size=0.3, shuffle=False)
print(len(X), len(teste))`,[[1,[],null,[],0],[2,0,0,0,0],[3,[[`X`,`[0, 1, 2, …, 29]`]],0,0,0],[4,[[`X`,`[0, 1, 2, …, 29]`],[`treino`,`[0, 1, 2, …, 20]`],[`teste`,`[21, 22, 23, 24, 25, 26, 27, 28, 29]`]],0,0,0],[5,0,0,0,5]]]]],"escala-e-modelo-juntos":[[[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 1000], [9, 1100], [5, 1300]]
y = ['baixo', 'alto', 'médio']
novos = [[2, 1090], [8, 1010]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]]],0],[5,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`]],0,0,0],[6,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]],[2,[`l`,``,[`[2, 1090]`,`[8, 1010]`]]]],0],[7,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,18]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 1000], [9, 1100], [5, 1300]]
y = ['baixo', 'alto', 'médio']
novos = [[2, 1090], [8, 1010]]
p = make_pipeline(KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]]],0],[5,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`]],0,0,0],[6,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]],[2,[`l`,``,[`[2, 1090]`,`[8, 1010]`]]]],0],[7,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,18]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 1000], [9, 1100], [5, 1300]]
y = ['baixo', 'alto', 'médio']
novos = [[2, 1090], [8, 1010]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict_proba(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]]],0],[5,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`]],0,0,0],[6,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 1000]`,`[9, 1100]`,`[5, 1300]`]]],[2,[`l`,``,[`[2, 1090]`,`[8, 1010]`]]]],0],[7,[[`X`,1],[`y`,`['baixo', 'alto', 'médio']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,35]]]],[[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[2, 500], [8, 540], [4, 700]]
y = ['A', 'B', 'C']
novos = [[3, 535], [7, 505]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]]],0],[5,[[`X`,1],[`y`,`['A', 'B', 'C']`]],0,0,0],[6,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]],[2,[`l`,``,[`[3, 535]`,`[7, 505]`]]]],0],[7,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,11]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[2, 500], [8, 540], [4, 700]]
y = ['A', 'B', 'C']
novos = [[3, 535], [7, 505]]
p = make_pipeline(KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]]],0],[5,[[`X`,1],[`y`,`['A', 'B', 'C']`]],0,0,0],[6,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]],[2,[`l`,``,[`[3, 535]`,`[7, 505]`]]]],0],[7,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,11]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[2, 500], [8, 540], [4, 700]]
y = ['A', 'B', 'C']
novos = [[3, 535], [7, 505]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict_proba(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]]],0],[5,[[`X`,1],[`y`,`['A', 'B', 'C']`]],0,0,0],[6,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2]],0,[[1,[`l`,``,[`[2, 500]`,`[8, 540]`,`[4, 700]`]]],[2,[`l`,``,[`[3, 535]`,`[7, 505]`]]]],0],[7,[[`X`,1],[`y`,`['A', 'B', 'C']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,35]]]],[[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 200], [7, 230], [3, 400]]
y = ['sim', 'não', 'talvez']
novos = [[1, 225], [6, 205]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]]],0],[5,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`]],0,0,0],[6,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]],[2,[`l`,``,[`[1, 225]`,`[6, 205]`]]]],0],[7,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,15]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 200], [7, 230], [3, 400]]
y = ['sim', 'não', 'talvez']
novos = [[1, 225], [6, 205]]
p = make_pipeline(KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]]],0],[5,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`]],0,0,0],[6,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]],[2,[`l`,``,[`[1, 225]`,`[6, 205]`]]]],0],[7,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,15]]],[`from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import MinMaxScaler
from sklearn.neighbors import KNeighborsClassifier
X = [[1, 200], [7, 230], [3, 400]]
y = ['sim', 'não', 'talvez']
novos = [[1, 225], [6, 205]]
p = make_pipeline(MinMaxScaler(), KNeighborsClassifier(1))
p.fit(X, y)
print(p.predict_proba(novos).tolist())`,[[1,[],null,[],0],[2,0,0,0,0],[3,0,0,0,0],[4,[[`X`,1]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]]],0],[5,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`]],0,0,0],[6,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2]],0,[[1,[`l`,``,[`[1, 200]`,`[7, 230]`,`[3, 400]`]]],[2,[`l`,``,[`[1, 225]`,`[6, 205]`]]]],0],[7,[[`X`,1],[`y`,`['sim', 'não', 'talvez']`],[`novos`,2],[`p`,`Pipeline`]],0,0,0],[8,0,0,0,0],[9,0,0,0,35]]]]]};export{e as default};